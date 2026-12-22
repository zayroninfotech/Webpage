import { api, authorize } from "@/lib/api";
import type { Entry, Site } from "@/lib/types";
import { useState } from "react";
import {
  LockKeyhole,
  Inbox,
  FolderOpen,
  Newspaper,
  Building2,
} from "lucide-react";
import "./admin.css";
const tabs = [Inbox, FolderOpen, Newspaper, Building2];
const fields = {
  company: ["address", "email", "phone", "linkedin", "facebook", "instagram"],
  news: ["title", "category", "body", "image"],
  projects: ["title", "location", "technology", "capacity", "stage", "image"],
};
export function Admin({
  site,
  refresh,
}: {
  site: Site;
  refresh: () => Promise<void>;
}) {
  const [logged, login] = useState(false),
    [rows, save] = useState<Entry[]>([]),
    [tab, select] = useState<keyof typeof fields | "enquiries">("enquiries"),
    [edit, set] = useState<Entry>({}),
    [msg, say] = useState(""),
    [filter, choose] = useState("");
  async function run(fn: () => Promise<void>) {
    say("");
    try {
      await fn();
    } catch (e) {
      if (!(e instanceof Error)) throw e;
      say(e.message);
      if (e.message === "Sign in again") login(false);
    }
  }
  async function reload() {
    save(await api<Entry[]>("enquiries"));
    await refresh();
  }
  if (!logged)
    return (
      <section className="admin admin-login">
        <div>
          <LockKeyhole />
          <span className="kicker">Zayron Green Energy</span>
          <h1>Administration</h1>
          <p>Sign in to manage enquiries, projects and company information.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const password = String(
                new FormData(e.currentTarget).get("password"),
              );
              run(async () => {
                authorize(
                  (await api<{ token: string }>("login", "POST", { password }))
                    .token,
                );
                await reload();
                login(true);
              });
            }}
          >
            <input
              name="password"
              autoComplete="current-password"
              aria-label="Admin password"
              type="password"
              required
              placeholder="Admin password"
            />
            <button>Sign in</button>
            <span role="status">{msg}</span>
          </form>
        </div>
      </section>
    );
  const record = tab === "company" ? site.company : edit;
  return (
    <section className="admin wrap section">
      <span className="kicker">Administration</span>
      <h1>Dashboard</h1>
      <p>
        {rows.length} enquiries ·{" "}
        {rows.filter((r) => r.status === "New").length} new ·{" "}
        {site.projects.length} projects · {site.news.length} articles
      </p>
      <div className="row">
        {["enquiries", "projects", "news", "company"].map((k, i) => {
          const Icon = tabs[i];
          return (
            <button
              aria-pressed={tab === k}
              key={k}
              onClick={() => {
                select(k as typeof tab);
                set({});
                say("");
              }}
            >
              <Icon />
              {k}
            </button>
          );
        })}
        <button onClick={() => run(reload)}>Refresh</button>
        <button
          onClick={() =>
            run(async () => {
              await api("logout", "POST");
              authorize("");
              login(false);
              save([]);
            })
          }
        >
          Log out
        </button>
      </div>
      <p role="status">{msg}</p>
      {tab === "enquiries" ? (
        <>
          <select
            aria-label="Filter"
            onChange={(e) => choose(e.target.value)}
            value={filter}
          >
            <option value="">All</option>
            {[...new Set(rows.map((x) => x.type))].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <button
            onClick={() =>
              run(async () => {
                const a = document.createElement("a");
                a.href = URL.createObjectURL(await api<Blob>("export"));
                a.download = "enquiries.csv";
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 5000);
              })
            }
          >
            Export CSV
          </button>
          {rows
            .filter((x) => !filter || x.type === filter)
            .map((x) => (
              <article key={x._id}>
                <h3>
                  {x.type} · {x.name} · {new Date(x.createdAt).toLocaleString()}
                </h3>
                {x.email} {x.phone} {x.location}
                <p>{x.message}</p>
                <select
                  aria-label="Status"
                  value={x.status}
                  onChange={(e) =>
                    run(async () => {
                      await api("enquiries/" + x._id, "PATCH", {
                        status: e.target.value,
                      });
                      await reload();
                    })
                  }
                >
                  {["New", "In progress", "Closed"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </article>
            ))}
        </>
      ) : (
        <>
          <form
            key={tab + record._id + record.updatedAt}
            onSubmit={(e) => {
              e.preventDefault();
              const f = e.currentTarget,
                d = Object.fromEntries(new FormData(f));
              run(async () => {
                await api(
                  tab + (edit._id ? "/" + edit._id : ""),
                  edit._id || tab === "company" ? "PUT" : "POST",
                  d,
                );
                await refresh();
                f.reset();
                set({});
                say("Saved");
              });
            }}
          >
            <h3>
              {tab === "company"
                ? "Company details"
                : edit._id
                  ? "Edit entry"
                  : "New entry"}
            </h3>
            {fields[tab].map((k) => (
              <label key={k}>
                {k}
                {k === "image" ? (
                  <select name={k} defaultValue={record[k]}>
                    {["hybrid", "solar", "wind", "storage", "field"].map(
                      (i) => (
                        <option key={i}>{i}</option>
                      ),
                    )}
                  </select>
                ) : (
                  <textarea
                    name={k}
                    defaultValue={record[k]}
                    required={tab !== "company"}
                  />
                )}
              </label>
            ))}
            <button>Save {tab}</button>
            {edit._id && (
              <button type="button" onClick={() => set({})}>
                Cancel
              </button>
            )}
          </form>
          {tab !== "company" &&
            site[tab].map((x) => (
              <article key={x._id}>
                <h3>{x.title}</h3>
                <button
                  onClick={() => {
                    set(x);
                    scrollTo(0, 0);
                  }}
                >
                  Edit
                </button>{" "}
                <button
                  onClick={() =>
                    confirm("Delete this entry?") &&
                    run(async () => {
                      await api(tab + "/" + x._id, "DELETE");
                      set({});
                      await refresh();
                    })
                  }
                >
                  Delete
                </button>
              </article>
            ))}
        </>
      )}
    </section>
  );
}
