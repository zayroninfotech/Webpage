import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRightLeft, ArrowUpRight, BriefcaseBusiness, Check, CheckCircle2, Code2, Combine, Crop, Droplets, Eraser,
  EyeOff, FileArchive, FileImage, FileMinus, FileOutput, FileText, Gauge, Image as ImageIcon, ImagePlus, Languages,
  Layers, ListOrdered, Lock, LockOpen, MessagesSquare, Minimize2, PenLine, Presentation, ReceiptText, RotateCw, Rocket,
  ScanFace, ScanText, Scaling, Search, Sheet, ShieldCheck, ShoppingBag, Sparkles, Split, Stamp, Zap, type LucideIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { tools } from "@/data/zayrodocxTools";
import hero from "@/assets/zayrodocx-detail-hero-v2.png";

const LIVE_URL = "https://www.zayrodocx.com/";
const EASE = [0.22, 1, 0.36, 1] as const;
const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63946]";

const toolFilters = [
  { id: "all", label: "All", icon: Layers, categories: null as string[] | null },
  { id: "pdf", label: "PDF Tools", icon: FileText, categories: ["PDF management", "PDF optimization", "PDF editing", "PDF security"] },
  { id: "convert", label: "Convert PDF", icon: ArrowRightLeft, categories: ["Convert PDF"] },
  { id: "ai", label: "AI & Images", icon: Sparkles, categories: ["AI document intelligence", "Special tools", "Image studio"] },
];

type CardTheme = { head: string; tile: string; icon: LucideIcon };
const themes: Record<string, CardTheme> = {
  red: { head: "text-red-600", tile: "bg-red-50 text-red-600", icon: Layers },
  orange: { head: "text-orange-600", tile: "bg-orange-50 text-orange-600", icon: Gauge },
  sky: { head: "text-sky-600", tile: "bg-sky-50 text-sky-600", icon: PenLine },
  emerald: { head: "text-emerald-700", tile: "bg-emerald-50 text-emerald-600", icon: ShieldCheck },
  blue: { head: "text-blue-600", tile: "bg-blue-50 text-blue-600", icon: ArrowRightLeft },
  violet: { head: "text-violet-600", tile: "bg-violet-50 text-violet-600", icon: Sparkles },
  indigo: { head: "text-indigo-600", tile: "bg-indigo-50 text-indigo-600", icon: Rocket },
  pink: { head: "text-pink-600", tile: "bg-pink-50 text-pink-600", icon: ImageIcon },
};

type Tool = (typeof tools)[number];
const toolCards: { id: string; title: string; theme: string; pick: (all: Tool[]) => Tool[] }[] = [
  { id: "mgmt", title: "PDF management", theme: "red", pick: (all) => all.filter((t) => t.category === "PDF management") },
  { id: "security", title: "PDF security", theme: "emerald", pick: (all) => all.filter((t) => t.category === "PDF security") },
  { id: "ai", title: "AI document intelligence", theme: "violet", pick: (all) => all.filter((t) => t.category === "AI document intelligence") },
  { id: "img1", title: "Image studio", theme: "pink", pick: (all) => all.filter((t) => t.category === "Image studio").slice(0, 5) },
  { id: "opt", title: "PDF optimization", theme: "orange", pick: (all) => all.filter((t) => t.category === "PDF optimization") },
  { id: "to", title: "Convert to PDF", theme: "blue", pick: (all) => all.filter((t) => t.category === "Convert PDF" && /to PDF$/.test(t.name)) },
  { id: "special", title: "Special tools", theme: "indigo", pick: (all) => all.filter((t) => t.category === "Special tools") },
  { id: "img2", title: "Image studio · more", theme: "pink", pick: (all) => all.filter((t) => t.category === "Image studio").slice(5) },
  { id: "edit", title: "PDF editing", theme: "sky", pick: (all) => all.filter((t) => t.category === "PDF editing") },
  { id: "from", title: "Convert from PDF", theme: "blue", pick: (all) => all.filter((t) => t.category === "Convert PDF" && !/to PDF$/.test(t.name)) },
];

const toolIcons: Record<string, LucideIcon> = {
  "Merge PDF": Combine, "Split PDF": Split, "Remove Pages": FileMinus, "Extract Pages": FileOutput,
  "Image to PDF": FileImage, "Compress PDF": FileArchive, "OCR PDF": ScanText, "Invoice Extractor": ReceiptText,
  "AI Summarizer": Sparkles, "Translate PDF": Languages, "Word to PDF": FileText, "PowerPoint to PDF": Presentation,
  "Excel to PDF": Sheet, "HTML to PDF": Code2, "PDF to JPG": ImageIcon, "PDF to Word": FileText,
  "PDF to PowerPoint": Presentation, "PDF to Excel": Sheet, "Rotate PDF": RotateCw, "Add Page Numbers": ListOrdered,
  "Add Watermark": Droplets, "Sign PDF": PenLine, "Crop PDF": Crop, "Protect PDF": Lock, "Unlock PDF": LockOpen,
  "Redact PDF": EyeOff, "Compress Image": Minimize2, "Rotate Image": RotateCw, "Resize Image": Scaling,
  "Crop Image": Crop, "Image to JPG": FileImage, "From JPG": ImagePlus, "Blur Face": ScanFace,
  "Remove Background": Eraser, "Image Watermark": Stamp, "Image to Text": ScanText,
  "AI Resume Analyzer": BriefcaseBusiness, "AI Product Recommender": ShoppingBag, "AI PDF Chat": MessagesSquare,
};

const demos = [
  {
    tab: "OCR", label: "Scan to searchable", title: "Make scanned documents searchable",
    body: "OCR reads photographed and scanned pages while keeping the original page layout, so the text becomes selectable and searchable.",
    points: ["Works on photographed and scanned pages", "Preserves the original page layout", "Text becomes selectable, searchable and editable"],
    video: "/zayrodocx/ocr.mp4", poster: "/zayrodocx/ocr_poster.jpg",
  },
  {
    tab: "Merge PDF", label: "Merge", title: "Bring every page together",
    body: "Add PDFs, reorder them, then export one clean file.",
    points: ["Add several PDFs at once", "Reorder files before you export", "Download one clean merged file"],
    video: "/zayrodocx/merge.mp4", poster: "/zayrodocx/merge_poster.jpg",
  },
  {
    tab: "AI Summarizer", label: "Summarize", title: "Get to the point faster",
    body: "Find the key points of a long document and jump back to their source pages.",
    points: ["Key points from long documents", "Jump back to the source pages", "Spend less time reading"],
    video: "/zayrodocx/ai_summariser.mp4", poster: "/zayrodocx/ai_summariser_poster.jpg",
  },
];

const strip = [
  { icon: Zap, label: "New tools added regularly" },
  { icon: Check, label: "No account required for basic tools" },
  { icon: FileText, label: "PDF, Word, Excel, PPT & image support" },
  { icon: ScanText, label: "OCR for Scanned Documents" },
];

const steps = [
  { n: "01", name: "Upload", title: "Drop in your file", body: "Drag in a PDF, Word file, spreadsheet, image or scan. No account needed for most tools." },
  { n: "02", name: "Configure", title: "Choose your tool", body: "Choose a tool — convert, compress, merge, OCR or summarize — and configure what you need." },
  { n: "03", name: "Export", title: "Download the result", body: "Get your finished file back in seconds, ready to download or share." },
];

const workList = ["upload.pdf", "contract-final.docx", "scan_0142.jpg", "invoice_aug.pdf"];

const Eyebrow = ({ children, light = false }: { children: string; light?: boolean }) => (
  <p className={`flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] ${light ? "text-[#ff7079]" : "text-[#E63946]"}`}>
    <span className={`h-px w-6 ${light ? "bg-[#ff7079]" : "bg-[#E63946]"}`} aria-hidden="true" />
    {children}
  </p>
);

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: EASE },
};

export default function ZayroDocX() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [activeDemo, setActiveDemo] = useState(0);

  const visibleTools = useMemo(() => {
    const allowed = toolFilters.find((f) => f.id === filter)?.categories ?? null;
    const q = query.trim().toLowerCase();
    return tools.filter(
      (tool) => (!allowed || allowed.includes(tool.category)) && `${tool.name} ${tool.description}`.toLowerCase().includes(q)
    );
  }, [filter, query]);
  const cards = useMemo(
    () => toolCards.map((card) => ({ ...card, items: card.pick(visibleTools) })).filter((card) => card.items.length > 0),
    [visibleTools]
  );
  const demo = demos[activeDemo];

  return (
    <div className="min-h-screen bg-white text-[#141414] selection:bg-[#E63946] selection:text-white">
      <Navbar />
      <main className="pt-24">
        {/* HERO */}
        <section className="bg-white">
          <div className="container mx-auto px-4 pb-8 pt-6 lg:px-8 lg:pb-10 lg:pt-6">
            <Link to="/projects" className={`inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-[#141414] ${focusRing}`}>
              <ArrowLeft size={16} /> Back to projects
            </Link>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="lg:col-span-6">
                <Eyebrow>Document workspace</Eyebrow>
                <h1 className="mt-6 font-sans font-extrabold leading-[1.05] tracking-[-0.03em]" style={{ fontSize: "clamp(2.5rem, 5vw, 4.4rem)" }}>
                  Professional PDF <span className="whitespace-nowrap">&amp; Image Tools</span>
                  <span className="block text-[#E63946]">All in One Place</span>
                </h1>
                <p className="mt-6 max-w-[30rem] text-[1.05rem] leading-[1.7] text-slate-600">
                  Merge, split, compress and convert PDFs. Edit documents, enhance images, and extract text with OCR — all in one place.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex h-12 items-center gap-2 rounded-lg bg-[#E63946] px-6 font-bold text-white transition-colors hover:bg-[#C62F3B] ${focusRing}`}>
                    <Zap size={17} aria-hidden="true" /> Get Started Free
                  </a>
                  <a href="#tools" className={`inline-flex h-12 items-center gap-2 rounded-lg border border-slate-300 px-6 font-bold transition-colors hover:border-[#141414] ${focusRing}`}>
                    Browse tools
                  </a>
                </div>
                <div className="mt-9 flex flex-wrap gap-x-12 gap-y-5">
                  <div>
                    <p className="text-3xl font-extrabold leading-none tabular-nums">39</p>
                    <p className="mt-1.5 text-[12px] text-slate-500">Tools Available</p>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold leading-none tabular-nums">31</p>
                    <p className="mt-1.5 text-[12px] text-slate-500">Tools Free to Use</p>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold leading-none text-[#E63946]">AI OCR</p>
                    <p className="mt-1.5 text-[12px] text-[#C62F3B]">Document Intelligence</p>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08, ease: EASE }} className="lg:col-span-6">
                <div className="relative aspect-[4/3.1] overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 shadow-[0_30px_60px_-30px_rgba(20,20,20,0.35)]">
                  <img src={hero} alt="Laptop displaying document and image workflows" className="absolute inset-0 h-full w-full object-cover object-center" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURE STRIP */}
        <section className="border-y border-slate-200 bg-slate-50" aria-label="Highlights">
          <ul className="container mx-auto grid gap-x-8 gap-y-3 px-4 py-4 text-[13px] text-slate-600 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
            {strip.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center justify-center gap-2.5">
                <Icon size={15} className="shrink-0 text-[#E63946]" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </section>

        {/* TOOLS */}
        <section id="tools" className="scroll-mt-24 bg-white py-10 lg:py-14">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="font-sans font-extrabold leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.75rem)" }}>
                  Explore 39 Professional Tools
                </h2>
                <p className="mt-2 text-slate-600">Powerful PDF and image tools, all in one place.</p>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tools">
                {toolFilters.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilter(id)}
                    aria-pressed={filter === id}
                    className={`inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[15px] font-bold transition-colors ${focusRing} ${
                      filter === id ? "border-[#E63946] bg-[#E63946] text-white" : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    {id !== "all" && <Icon size={18} strokeWidth={2} aria-hidden="true" />}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <label className="relative mt-8 block max-w-md">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <span className="sr-only">Search tools</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tools"
                className="h-12 w-full rounded-full border border-slate-300 bg-white pl-11 pr-4 outline-none transition-shadow focus:border-[#E63946] focus:ring-2 focus:ring-[#E63946]/20"
              />
            </label>
            <p className="sr-only" aria-live="polite">Showing {visibleTools.length} tools</p>

            <div className="mt-8 gap-5 md:columns-2 xl:columns-4">
              {cards.map((card) => {
                const theme = themes[card.theme];
                const HeadIcon = theme.icon;
                return (
                  <div key={card.id} className="mb-5 break-inside-avoid rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(20,20,20,0.04)]">
                    <h3 className={`flex items-center gap-2.5 text-[15px] font-extrabold uppercase tracking-[0.06em] ${theme.head}`}>
                      <HeadIcon size={18} strokeWidth={2.2} aria-hidden="true" />
                      {card.title}
                    </h3>
                    <ul className="mt-4 space-y-1">
                      {card.items.map((tool) => {
                        const Icon = toolIcons[tool.name] ?? FileText;
                        return (
                          <li key={tool.name}>
                            <a
                              href={tool.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={tool.description}
                              className="group flex items-center gap-3.5 rounded-2xl p-2 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E63946]"
                            >
                              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${theme.tile}`}>
                                <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-2">
                                  <span className="truncate text-[1.02rem] font-bold leading-tight group-hover:text-[#C62F3B]">{tool.name}</span>
                                  {tool.ai && <span className="shrink-0 rounded-md bg-violet-100 px-1.5 py-0.5 text-[10px] font-extrabold text-violet-700">AI</span>}
                                </span>
                                <span className="mt-0.5 block truncate text-sm text-slate-600">{tool.description}</span>
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>

            {visibleTools.length === 0 && (
              <p className="rounded-xl bg-slate-50 p-8 text-center text-slate-600">No tools match your search. Try another term or category.</p>
            )}

            <div className="mt-6 text-center">
              <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 font-bold text-[#C62F3B] underline-offset-4 hover:underline ${focusRing}`}>
                Open the full app <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* SEE IT IN ACTION */}
        <section id="demos" className="scroll-mt-24 border-t border-slate-200 bg-slate-50 py-10 lg:py-14">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div {...reveal}>
              <Eyebrow>See it in action</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-sans font-extrabold leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.75rem)" }}>
                Built to feel like part of your workflow
              </h2>
              <p className="mt-3 text-slate-600">A closer look at three tools people reach for the most.</p>
            </motion.div>

            <div className="mt-6 inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1" role="group" aria-label="Choose a demonstration">
              {demos.map((item, index) => (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => setActiveDemo(index)}
                  aria-pressed={activeDemo === index}
                  className={`rounded-md px-4 py-2 text-sm font-bold transition-colors ${focusRing} ${
                    activeDemo === index ? "bg-[#E63946] text-white" : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.tab}
                </button>
              ))}
            </div>

            <div className="mt-6 grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
              <div className="lg:col-span-5">
                <Eyebrow>{demo.label}</Eyebrow>
                <h3 className="mt-4 font-sans text-[1.75rem] font-extrabold leading-tight tracking-[-0.01em] lg:text-[2rem]">{demo.title}</h3>
                <p className="mt-4 leading-[1.7] text-slate-600">{demo.body}</p>
                <ul className="mt-6 space-y-3">
                  {demo.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#E63946]" strokeWidth={3} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a href="/zayrodocx/overview.mp4" target="_blank" rel="noopener noreferrer" className={`mt-8 inline-flex items-center gap-2 text-sm font-bold underline decoration-[#E63946] decoration-2 underline-offset-4 ${focusRing}`}>
                  Watch the full overview video
                </a>
              </div>
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <video key={demo.video} controls playsInline preload="metadata" poster={demo.poster} aria-label={`${demo.tab} product demonstration`} className="aspect-video w-full bg-slate-100 object-contain">
                    <source src={demo.video} type="video/mp4" />
                    Your browser does not support video.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="bg-white py-10 lg:py-14">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div {...reveal}>
              <Eyebrow>How it works</Eyebrow>
              <h2 className="mt-5 max-w-xl font-sans font-extrabold leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.75rem)" }}>
                Three steps. No learning curve.
              </h2>
            </motion.div>
            <ol className="mt-7 grid gap-4 md:grid-cols-3">
              {steps.map((step, i) => (
                <motion.li
                  key={step.n}
                  {...reveal}
                  transition={{ duration: 0.55, delay: i * 0.07, ease: EASE }}
                  className="rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#E63946]/40"
                >
                  <p className="font-mono text-[12px] font-bold text-[#E63946]">{step.n} — {step.name}</p>
                  <h3 className="mt-4 text-xl font-extrabold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* BUILT FOR EVERYDAY USE */}
        <section className="bg-white pb-10 lg:pb-14">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div {...reveal} className="grid items-center gap-10 rounded-3xl bg-[#0F0F10] p-8 text-white sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-14">
              <div>
                <Eyebrow light>Built for everyday use</Eyebrow>
                <h2 className="mt-5 font-sans font-extrabold leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)" }}>
                  Works the way you already work
                </h2>
                <p className="mt-5 max-w-md leading-[1.7] text-slate-300">
                  No installs, no plugins, no learning curve. Open your browser, drop in a file, and get your result. Basic tools work without an account.
                </p>
                <ul className="mt-7 space-y-3.5">
                  {["No account required for basic tools", "Works in any modern browser, nothing to install", "Original formatting is preserved on conversion"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-200">
                      <CheckCircle2 size={18} className="shrink-0 text-[#ff7079]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 font-mono text-sm" aria-label="Example of processed files">
                <ul>
                  {workList.map((file) => (
                    <li key={file} className="flex items-center justify-between border-b border-white/10 py-4 last:border-b-0">
                      <span className="text-slate-300">{file}</span>
                      <span className="flex items-center gap-2 text-[12px] text-slate-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" /> done
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
