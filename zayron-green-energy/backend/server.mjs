import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import jwt from "jsonwebtoken";
import mail from "nodemailer";
import mongoose from "mongoose";
import { z } from "zod";
import { readFileSync, mkdirSync } from "node:fs";
import { scrypt, timingSafeEqual, randomUUID } from "node:crypto";
import { promisify } from "node:util";
import { resolve } from "node:path";
import { pages, company } from "../src/data/site.ts";
const {
  MONGO_URI,
  JWT_SECRET,
  ADMIN_HASH,
  SMTP_URL,
  NOTIFY_TO,
  MAIL_FROM,
  PORT = 4179,
  SITE_URL = "http://127.0.0.1:4179",
  GA_ID = "",
  SEARCH_TOKEN = "",
} = process.env;
if (
  !ADMIN_HASH ||
  JWT_SECRET?.length < 40 === true ||
  !JWT_SECRET ||
  new URL(SITE_URL).origin !== SITE_URL
)
  throw Error("Check .env");
if (
  process.env.NODE_ENV === "production" &&
  (!MONGO_URI || !SITE_URL.startsWith("https://"))
)
  throw Error("Configure production MongoDB and HTTPS");
let local;
if (!MONGO_URI) {
  mkdirSync(".data", { recursive: true });
  const { MongoMemoryServer } = await import("mongodb-memory-server-core");
  local = await MongoMemoryServer.create({
    binary: { version: "8.2.6" },
    instance: { dbPath: resolve(".data"), storageEngine: "wiredTiger" },
  });
}
await mongoose.connect(MONGO_URI || local.getUri("zayron"));
const app = express(),
  limit = (max) =>
    rateLimit({
      windowMs: 900000,
      max,
      message: { error: "Too many attempts. Try again in 15 minutes." },
    });
if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        "frame-src": ["'self'", "https://www.google.com"],
        "script-src": ["'self'", "https://www.googletagmanager.com"],
        "connect-src": ["'self'", "https://*.google-analytics.com"],
        "upgrade-insecure-requests": SITE_URL.startsWith("https") ? [] : null,
      },
    },
  }),
  cors({ origin: SITE_URL }),
  express.json({ limit: "32kb" }),
);
const str = z.string().trim().min(1).max(160),
  opt = str.or(z.literal("")).optional(),
  email = z.email().max(254),
  url = z
    .url({ protocol: /^https$/ })
    .max(500)
    .or(z.literal(""))
    .optional();
const schemas = {
  projects: z.object({
    title: str,
    location: str,
    technology: str,
    capacity: str,
    stage: str,
    image: z.enum(["hybrid", "wind", "solar", "storage", "ev", "field"]),
  }),
  news: z.object({
    title: str,
    category: str,
    body: z.string().trim().min(10).max(12000),
    image: z.enum(["hybrid", "wind", "solar", "storage", "ev", "field"]),
  }),
  company: z.object({
    address: opt,
    email: email.or(z.literal("")).optional(),
    phone: opt,
    linkedin: url,
    facebook: url,
    instagram: url,
  }),
  enquiries: z.object({
    type: z.enum([
      "Contact",
      "Partnership",
      "Investor",
      "Landowner",
      "Project",
      "Newsletter",
    ]),
    email,
    name: opt,
    phone: opt,
    location: opt,
    message: z.string().trim().max(3000).optional(),
    website: z.literal("").optional(),
  }),
};
const models = {};
for (const [key, schema] of Object.entries(schemas)) {
  const fields = Object.fromEntries(
    Object.entries(schema.shape).map(([k, v]) => [
      k,
      {
        type: String,
        required: !v.isOptional(),
        validate: (x) => v.safeParse(x).success,
      },
    ]),
  );
  if (key === "enquiries")
    fields.status = {
      type: String,
      enum: ["New", "In progress", "Closed"],
      default: "New",
    };
  const modelSchema = new mongoose.Schema(fields, { timestamps: true });
  if (key === "enquiries")
    modelSchema.index(
      { email: 1 },
      { unique: true, partialFilterExpression: { type: "Newsletter" } },
    );
  models[key] = mongoose.model(key, modelSchema);
}
const marker = mongoose.model("setup", new mongoose.Schema({ _id: String }));
if (!(await marker.exists({ _id: "initial" }))) {
  await models.projects.create({
    title: "Proposed Solar & Wind Hybrid Renewable Energy Project",
    stage: "Under Feasibility Assessment",
    location: "Sankhavaram, Kakinada district, Andhra Pradesh",
    technology: "Solar & wind hybrid",
    capacity: "To be determined",
    image: "hybrid",
  });
  for (const [title, category, image, body] of [
    [
      "When do solar and wind work well together?",
      "Hybrid energy",
      "wind",
      "A site with strong sunlight and wind is a starting point. Developers compare hourly output estimates to see whether wind can complement daytime solar production. If both peak together, the grid connection may limit how much power the site can deliver.",
    ],
    [
      "What to bring to a solar site discussion",
      "Solar technology",
      "field",
      "A boundary map, access details and a description of nearby shade help a developer assess the layout. Seasonal flooding and existing land use can change which areas are suitable for panels. Leave out identity documents and ownership records from your initial enquiry.",
    ],
    [
      "Reading a battery proposal",
      "Industry insights",
      "storage",
      "Power describes how quickly a battery can deliver electricity. Energy describes how much it holds. Ask for both figures and the usable discharge duration when comparing proposals for a factory or charging site.",
    ],
  ])
    await models.news.create({ title, category, image, body });
  await marker.create({ _id: "initial" });
}
const api = express.Router(),
  sessions = new Set();
app.use("/api", api);
const fail = (res, status, error) => res.status(status).json({ error });
api.get("/site", async (req, res) =>
  res.json({
    company: (await models.company.findOne()) || {},
    news: await models.news.find().sort("-createdAt"),
    projects: await models.projects.find().sort("-createdAt"),
  }),
);
const transport = SMTP_URL && mail.createTransport(SMTP_URL);
api.post("/enquiries", limit(20), async (req, res) => {
  const d = schemas.enquiries.strict().parse(req.body);
  if (
    d.type !== "Newsletter" &&
    (!d.name || !d.message || (d.type === "Landowner" && !d.location))
  )
    return fail(res, 400, "Complete the required fields.");
  d.email = d.email.toLowerCase();
  try {
    await models.enquiries.create(d);
  } catch (e) {
    if (e.code === 11000) return res.json({ ok: true });
    throw e;
  }
  res.status(201).json({ ok: true });
  if (transport)
    transport
      .sendMail({
        from: MAIL_FROM,
        to: NOTIFY_TO,
        subject: "Zayron | " + d.type,
        text: JSON.stringify(d, null, 2),
      })
      .catch(() => console.error("Notification failed"));
});
api.post("/login", limit(8), async (req, res) => {
  const [salt, hash] = ADMIN_HASH.split(".");
  const key = await promisify(scrypt)(
    z.string().max(256).parse(req.body?.password),
    salt,
    64,
  );
  if (!timingSafeEqual(key, Buffer.from(hash, "hex")))
    return fail(res, 401, "Incorrect password");
  const id = randomUUID();
  sessions.add(id);
  setTimeout(() => sessions.delete(id), 3600000).unref();
  res.json({ token: jwt.sign({ id }, JWT_SECRET, { expiresIn: "1h" }) });
});
api.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  try {
    req.id = jwt.verify(req.headers.authorization?.split(" ")[1], JWT_SECRET, {
      algorithms: ["HS256"],
    }).id;
    if (sessions.has(req.id)) return next();
  } catch {}
  fail(res, 401, "Sign in again");
});
api.post("/logout", (req, res) => {
  sessions.delete(req.id);
  res.json({ ok: true });
});
api.get("/enquiries", async (req, res) =>
  res.json(await models.enquiries.find().sort("-createdAt")),
);
api.get("/export", async (req, res) => {
  const keys = [
    "createdAt",
    "type",
    "name",
    "email",
    "phone",
    "location",
    "message",
    "status",
  ];
  const cell = (v) =>
    '"' +
    String(v ?? "")
      .replace(/^([\s]*[=+@-])/, "'$1")
      .replaceAll('"', '""') +
    '"';
  res.attachment("enquiries.csv").write(keys.join(",") + "\r\n");
  for await (const row of models.enquiries.find().cursor())
    res.write(keys.map((k) => cell(row[k])).join(",") + "\r\n");
  res.end();
});
api.put("/company", async (req, res) =>
  res.json(
    await models.company.findOneAndUpdate(
      {},
      schemas.company.strict().parse(req.body),
      { upsert: true, new: true },
    ),
  ),
);
api.patch("/enquiries/:id", async (req, res) =>
  res.json(
    await models.enquiries
      .findByIdAndUpdate(
        req.params.id,
        {
          status: z
            .enum(["New", "In progress", "Closed"])
            .parse(req.body.status),
        },
        { new: true },
      )
      .orFail(),
  ),
);
for (const key of ["projects", "news"]) {
  api.post("/" + key, async (req, res) =>
    res.json(await models[key].create(schemas[key].strict().parse(req.body))),
  );
  api.put("/" + key + "/:id", async (req, res) =>
    res.json(
      await models[key]
        .findByIdAndUpdate(
          req.params.id,
          schemas[key].strict().parse(req.body),
          { new: true },
        )
        .orFail(),
    ),
  );
  api.delete("/" + key + "/:id", async (req, res) =>
    res.json(await models[key].findByIdAndDelete(req.params.id).orFail()),
  );
}
app.get("/robots.txt", (req, res) =>
  res
    .type("text")
    .send(
      "User-agent: *\nDisallow: /admin\nDisallow: /api/\nSitemap: " +
        SITE_URL +
        "/sitemap.xml",
    ),
);
app.get("/sitemap.xml", (req, res) =>
  res.type("xml").send(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      Object.keys(pages)
        .map((p) => "<url><loc>" + SITE_URL + p + "</loc></url>")
        .join("") +
      "</urlset>",
  ),
);
app.use(express.static("dist", { index: false }));
const html = readFileSync("dist/index.html", "utf8");
app.get(/.*/, (req, res) => {
  const [title, desc] = pages[req.path] || ["Administration", company];
  const url = SITE_URL + req.path;
  if (!pages[req.path] && req.path != "/admin") res.status(404);
  const meta = pages[req.path]
    ? '<link rel="canonical" href="' +
      url +
      '"><meta property="og:url" content="' +
      url +
      '">'
    : '<meta name="robots" content="noindex">';
  res.send(
    html.replace(
      "<!--seo-->",
      meta +
        "<title>" +
        title +
        ' | Zayron Green Energy</title><meta name="description" content="' +
        desc +
        '"><meta property="og:title" content="' +
        title +
        '"><meta property="og:description" content="' +
        desc +
        '"><meta property="og:image" content="' +
        SITE_URL +
        '/hybrid1920.webp"><meta name="google-site-verification" content="' +
        SEARCH_TOKEN +
        '"><meta name="analytics" content="' +
        GA_ID +
        '"><script type="application/ld+json">' +
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: company,
          url: SITE_URL,
        }) +
        "</script>",
    ),
  );
});
app.use((e, req, res, next) => {
  if (res.headersSent) return next(e);
  if (e.name === "DocumentNotFoundError")
    return fail(res, 404, "Record not found");
  if (e.status || ["ZodError", "ValidationError", "CastError"].includes(e.name))
    return fail(res, 400, "Check your entries and try again.");
  console.error(e.name);
  fail(res, 500, "Service unavailable. Please try again later.");
});
app.listen(PORT, "127.0.0.1", () =>
  console.log("Zayron running at " + SITE_URL),
);
