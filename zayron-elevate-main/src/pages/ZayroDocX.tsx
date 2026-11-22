import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRightLeft, ArrowUpRight, BriefcaseBusiness, Check, CheckCircle2, Code2, Combine, Crop, Droplets, Eraser,
  EyeOff, FileArchive, FileImage, FileMinus, FileOutput, FileText, Gauge, Image as ImageIcon, ImagePlus, Languages,
  Layers, ListOrdered, Lock, LockOpen, MessagesSquare, Minimize2, PenLine, Presentation, ReceiptText, RotateCw, Rocket,
  ScanFace, ScanText, Scaling, Search, Sheet, ShieldCheck, ShoppingBag, Sparkles, Split, Stamp, Users, Play, type LucideIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { tools } from "@/data/zayrodocxTools";
import hero from "@/assets/zayrodocx-detail-hero-v2.png";
import ocrWorkflow from "@/assets/zayrodocx-ocr-workflow.png";
import imageStudio from "@/assets/zayrodocx-image-studio.png";
import fileWorkflow from "@/assets/zayrodocx-file-workflow.png";

const LIVE_URL = "https://zayrodocx.com/";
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

const steps = [
  { n: "01", name: "Upload", title: "Drop in your file", body: "Drag in a PDF, Word file, spreadsheet, image or scan. No account needed for most tools." },
  { n: "02", name: "Configure", title: "Choose your tool", body: "Choose a tool — convert, compress, merge, OCR or summarize — and configure what you need." },
  { n: "03", name: "Export", title: "Download the result", body: "Get your finished file back in seconds, ready to download or share." },
];

const facts = [
  { label: "Product type", value: "Web application" },
  { label: "Access", value: "Any modern browser, no install" },
  { label: "Tools", value: "39 tools, 31 free to use" },
  { label: "AI features", value: "OCR, summaries, translation, PDF chat" },
  { label: "Accounts", value: "Not required for basic tools" },
  { label: "Status", value: "Live" },
];

const problems = [
  { icon: Layers, title: "Many separate tools", body: "Teams juggle different sites to merge, convert, compress and sign. ZayroDocX puts them in one workspace." },
  { icon: ScanText, title: "Scanned, unsearchable files", body: "OCR turns scans and photos into selectable, searchable text while keeping the page layout." },
  { icon: Sparkles, title: "Long documents", body: "AI tools summarize, translate and answer questions, so people read less and find answers faster." },
];

const audiences = [
  { icon: BriefcaseBusiness, title: "Operations & admin", body: "Merge, split, compress and convert everyday paperwork." },
  { icon: ReceiptText, title: "Finance", body: "Pull fields out of invoices and convert reports to Excel." },
  { icon: Users, title: "HR & recruiting", body: "Analyze resumes and protect or redact sensitive files." },
  { icon: ImageIcon, title: "Content & design", body: "Resize, crop, compress and clean up images." },
];

const Eyebrow = ({ children, light = false }: { children: string; light?: boolean }) => (
  <p className={`flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] ${light ? "text-[#ff7079]" : "text-[#E63946]"}`}>
    <span className={`h-px w-6 ${light ? "bg-[#ff7079]" : "bg-[#E63946]"}`} aria-hidden="true" />
    {children}
  </p>
);

const SectionHead = ({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) => (
  <div>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="mt-4 max-w-2xl font-sans font-extrabold leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)" }}>{title}</h2>
    {lead && <p className="mt-3 max-w-2xl text-slate-600">{lead}</p>}
  </div>
);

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
      <main className="pt-20">
        {/* OVERVIEW HEADER */}
        <section className="bg-white">
          <div className="container mx-auto px-4 pb-8 pt-3 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <Link to="/projects" className={`inline-flex items-center gap-2 transition-colors hover:text-[#141414] ${focusRing}`}>
                <ArrowLeft size={16} /> Projects
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#141414]">ZayroDocX</span>
            </nav>

            <div className="mt-5 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="lg:col-span-6">
                <h1 className="font-sans font-extrabold leading-[1.05] tracking-[-0.03em]" style={{ fontSize: "clamp(2.5rem, 5vw, 4.2rem)" }}>
                  One workspace for every document task.
                </h1>
                <p className="mt-3 text-xl font-bold text-[#E63946]">One workspace for PDF, image and AI document tools.</p>
                <p className="mt-5 max-w-[32rem] leading-[1.7] text-slate-600">
                  ZayroDocX is a browser-based application for everyday document work. Merge, split, compress and convert PDFs, edit and protect files,
                  enhance images, and use OCR and AI to read, search and summarize documents.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex h-12 items-center gap-2 rounded-lg bg-[#E63946] px-6 font-bold text-white transition-colors hover:bg-[#C62F3B] ${focusRing}`}>
                    Open application <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                  <a href="#demos" className={`inline-flex h-12 items-center gap-2 rounded-lg border border-slate-300 px-6 font-bold transition-colors hover:border-[#141414] ${focusRing}`}>
                    <Play size={16} aria-hidden="true" /> Watch the demos
                  </a>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08, ease: EASE }} className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 shadow-[0_30px_60px_-30px_rgba(20,20,20,0.35)]">
                  <img src={hero} alt="Laptop displaying document and image workflows" className="absolute inset-0 h-full w-full object-cover object-center" />
                </div>
              </motion.div>
            </div>

            <dl className="mt-8 grid overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 sm:grid-cols-2 lg:grid-cols-6">
              {facts.map((f) => (
                <div key={f.label} className="border-b border-slate-200 px-5 py-4 last:border-b-0 sm:border-r lg:border-b-0 lg:last:border-r-0">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">{f.label}</dt>
                  <dd className="mt-1 text-sm font-bold leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* WHAT IT SOLVES */}
        <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <SectionHead eyebrow="Why it exists" title="What ZayroDocX solves" />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {problems.map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#E63946]"><Icon size={20} aria-hidden="true" /></span>
                  <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* IMAGE-LED WORKFLOWS */}
        <section className="border-t border-slate-200 bg-[#faf9f7] py-14 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="max-w-3xl font-sans text-3xl font-extrabold leading-tight tracking-tight lg:text-5xl">See what happens to the file after you upload it.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">ZayroDocX brings document intelligence and image work into the same browser workspace.</p>
            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <article className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_35px_rgba(20,20,20,0.07)]">
                <img src={ocrWorkflow} alt="Document scanned into a searchable digital page" loading="lazy" className="aspect-video w-full object-cover" />
                <div className="p-6 lg:p-8"><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E63946]">Document intelligence</span><h3 className="mt-3 text-2xl font-extrabold">Turn scans into usable information.</h3><p className="mt-3 leading-relaxed text-slate-600">OCR makes photographed pages searchable. AI tools can then summarize, translate, extract invoice details and answer questions about a PDF.</p><a href="#demos" className={`mt-5 inline-flex items-center gap-2 font-bold text-[#E63946] hover:underline ${focusRing}`}>See the OCR demo <ArrowUpRight size={17} /></a></div>
              </article>
              <article className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_35px_rgba(20,20,20,0.07)]">
                <img src={imageStudio} alt="Image editing workspace showing crop and background removal examples" loading="lazy" className="aspect-video w-full object-cover" />
                <div className="p-6 lg:p-8"><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E63946]">Image studio</span><h3 className="mt-3 text-2xl font-extrabold">Prepare images for the next step.</h3><p className="mt-3 leading-relaxed text-slate-600">Resize, crop, rotate and compress images. Convert formats, remove backgrounds, blur faces and extract text from pictures.</p><a href="#tools" className={`mt-5 inline-flex items-center gap-2 font-bold text-[#E63946] hover:underline ${focusRing}`}>Explore image tools <ArrowUpRight size={17} /></a></div>
              </article>
            </div>
          </div>
        </section>

        {/* TOOL CATALOGUE */}
        <section id="tools" className="scroll-mt-24 border-t border-slate-200 bg-slate-50 py-14 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHead eyebrow="Capabilities" title="Tool catalogue: 39 tools" lead="Everything the application can do, grouped by task." />
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tools">
                {toolFilters.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilter(id)}
                    aria-pressed={filter === id}
                    className={`inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-bold transition-colors ${focusRing} ${
                      filter === id ? "border-[#E63946] bg-[#E63946] text-white" : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
                    }`}
                  >
                    {id !== "all" && <Icon size={16} strokeWidth={2} aria-hidden="true" />}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <label className="relative mt-6 block max-w-md">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <span className="sr-only">Search tools</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tools"
                className="h-11 w-full rounded-full border border-slate-300 bg-white pl-11 pr-4 outline-none transition-shadow focus:border-[#E63946] focus:ring-2 focus:ring-[#E63946]/20"
              />
            </label>
            <p className="sr-only" aria-live="polite">Showing {visibleTools.length} tools</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {cards.map((card) => {
                const theme = themes[card.theme];
                const HeadIcon = theme.icon;
                return (
                  <div key={card.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h3 className={`flex items-center gap-2.5 text-[14px] font-extrabold uppercase tracking-[0.06em] ${theme.head}`}>
                      <HeadIcon size={18} strokeWidth={2.2} aria-hidden="true" />
                      {card.title}
                      <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">{card.items.length}</span>
                    </h3>
                    <ul className="mt-3 space-y-1">
                      {card.items.map((tool) => {
                        const Icon = toolIcons[tool.name] ?? FileText;
                        return (
                          <li key={tool.name}>
                            <a href={tool.url} target="_blank" rel="noopener noreferrer" className={`group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50 ${focusRing}`} aria-label={`Open ${tool.name} on ZayroDocX`}>
                              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${theme.tile}`}><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                              <span className="min-w-0 flex-1"><span className="flex items-center gap-2"><span className="text-[0.98rem] font-bold leading-tight group-hover:text-[#E63946]">{tool.name}</span>{tool.ai && <span className="shrink-0 rounded-md bg-violet-100 px-1.5 py-0.5 text-[10px] font-extrabold text-violet-700">AI</span>}</span><span className="mt-0.5 block text-[13px] leading-snug text-slate-600">{tool.description}</span></span>
                              <ArrowUpRight size={16} className="mt-2 shrink-0 text-slate-400 group-hover:text-[#E63946]" aria-hidden="true" />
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
              <p className="rounded-xl bg-white p-8 text-center text-slate-600">No tools match your search. Try another term or category.</p>
            )}
          </div>
        </section>

        {/* DEMOS */}
        <section id="demos" className="scroll-mt-24 border-t border-slate-200 bg-white py-8 lg:py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <SectionHead eyebrow="Product demos" title="See it working" lead="Short recordings of three of the most used tools." />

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

            <div className="mt-5 grid items-center gap-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
              <div className="lg:col-span-5">
                <Eyebrow>{demo.label}</Eyebrow>
                <h3 className="mt-4 font-sans text-[1.7rem] font-extrabold leading-tight tracking-[-0.01em]">{demo.title}</h3>
                <p className="mt-4 leading-[1.7] text-slate-600">{demo.body}</p>
                <ul className="mt-6 space-y-3">
                  {demo.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#E63946]" strokeWidth={3} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <video key={demo.video} autoPlay muted loop controls playsInline preload="metadata" poster={demo.poster} aria-label={`${demo.tab} product demonstration`} className="aspect-video w-full bg-slate-100 object-contain">
                    <source src={demo.video} type="video/mp4" />
                    Your browser does not support video.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FILE-TO-RESULT STORY */}
        <section className="border-t border-slate-200 bg-slate-50 py-14 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(20,20,20,0.10)]">
                <img src={fileWorkflow} alt="A paper document moves through a digital conversion workflow to a finished file" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div>
                <SectionHead eyebrow="How it works" title="From file to finished result" lead="A simple workflow across the whole product." />
                <ol className="mt-8 border-t border-slate-200">
                  {steps.map((step) => (
                    <li key={step.n} className="grid grid-cols-[42px_1fr] gap-4 border-b border-slate-200 py-5">
                      <span className="pt-1 text-sm font-bold text-[#E63946]">{step.n}</span>
                      <div><h3 className="text-lg font-extrabold">{step.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{step.body}</p></div>
                    </li>
                  ))}
                </ol>
                <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`mt-7 inline-flex items-center gap-2 font-bold text-[#E63946] hover:underline ${focusRing}`}>Try the workflow <ArrowUpRight size={17} /></a>
              </div>
            </div>
            <div className="mt-16 border-t border-slate-200 pt-8">
              <h3 className="text-xl font-extrabold">Built for the work you already do</h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {audiences.map(({ icon: Icon, title, body }) => (
                  <div key={title} className="border-t-2 border-[#E63946] pt-5">
                    <Icon size={23} className="text-[#E63946]" aria-hidden="true" />
                    <h4 className="mt-3 font-extrabold">{title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}



