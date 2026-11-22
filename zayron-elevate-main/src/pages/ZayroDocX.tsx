import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Code2, Combine, Crop, Droplets, Eraser, ExternalLink,
  EyeOff, FileArchive, FileImage, FileMinus, FileOutput, FileText, Image as ImageIcon, ImagePlus, Languages, ListOrdered,
  Lock, LockKeyhole, LockOpen, MessagesSquare, Minimize2, PenLine, Play, Presentation, ReceiptText, RotateCw, ScanFace,
  ScanText, Scaling, Search, Sheet, ShoppingBag, Sparkles, Split, Stamp, Layers, Gauge, ShieldCheck, ArrowRightLeft, Rocket, type LucideIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { tools } from "@/data/zayrodocxTools";
import hero from "@/assets/zayrodocx-detail-hero-v2.png";
import detail from "@/assets/zayrodocx-detail-hero.png";

const LIVE_URL = "https://www.zayrodocx.com/";
const EASE = [0.22, 1, 0.36, 1] as const;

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
  { title: "OCR PDF", headline: "Turn a scan into searchable text.", body: "OCR reads photographed and scanned pages while keeping the original page layout.", video: "/zayrodocx/ocr.mp4", poster: "/zayrodocx/ocr_poster.jpg" },
  { title: "Merge PDF", headline: "Bring every page together.", body: "Add PDFs, reorder them, then export one clean file.", video: "/zayrodocx/merge.mp4", poster: "/zayrodocx/merge_poster.jpg" },
  { title: "AI Summarizer", headline: "Get to the point faster.", body: "Find the key points of a long document and jump back to their source pages.", video: "/zayrodocx/ai_summariser.mp4", poster: "/zayrodocx/ai_summariser_poster.jpg" },
];

const capabilities = [
  { icon: FileText, label: "PDF and Office conversion" },
  { icon: ImageIcon, label: "Image editing" },
  { icon: Sparkles, label: "OCR and AI" },
  { icon: LockKeyhole, label: "Document security" },
];

const journey = [
  "Combine, split and edit PDF pages",
  "Convert between PDFs, Office files and images",
  "Search scans with OCR and summarize content",
];

const steps = [
  { title: "Upload", body: "Choose a PDF, Office file, image or scan." },
  { title: "Work", body: "Pick a tool and set up the result you need." },
  { title: "Download", body: "Save your finished file from the browser." },
];

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63946]";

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
          <div className="container mx-auto px-4 lg:px-8 pt-8 pb-16 lg:pt-10 lg:pb-24">
            <Link to="/projects" className={`inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#141414] transition-colors ${focusRing}`}>
              <ArrowLeft size={16} /> Back to projects
            </Link>

            <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="lg:col-span-6"
              >
                <div className="flex items-center gap-3">
                  <img src="/zayrodocx/logo-mark-128.png" alt="" className="h-11 w-11 object-contain" />
                  <div className="leading-tight">
                    <p className="text-xl font-extrabold tracking-tight">
                      Zayro<span className="text-[#E63946]">DocX</span>
                    </p>
                    <p className="mt-0.5 text-[12px] font-semibold text-slate-500">Smart document workspace</p>
                  </div>
                </div>

                <h1 className="mt-8 font-serif font-bold leading-[1.04] tracking-[-0.03em] text-balance" style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}>
                  Your documents, <span className="text-[#E63946]">working smarter.</span>
                </h1>
                <p className="mt-6 max-w-[34rem] text-[1.05rem] leading-[1.7] text-slate-600">
                  Merge, convert, edit and secure PDFs. Improve images. Extract text and understand long documents with AI. One browser workspace for the work that happens around a file.
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`group inline-flex h-12 items-center gap-2 rounded-full bg-[#C62F3B] px-7 font-semibold text-white transition-colors hover:bg-[#141414] ${focusRing}`}>
                    Open ZayroDocX <ExternalLink size={16} />
                  </a>
                  <a href="#tools" className={`group inline-flex h-12 items-center gap-2 rounded-full border border-slate-300 px-7 font-semibold transition-colors hover:border-[#141414] ${focusRing}`}>
                    Browse tools <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-sm text-slate-600">
                  <span><strong className="mr-1.5 font-serif text-3xl font-bold text-[#141414]">39</strong>tools</span>
                  <span><strong className="mr-1.5 font-serif text-3xl font-bold text-[#141414]">31</strong>free to use</span>
                  <span>Basic tools need no account</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
                className="lg:col-span-6"
              >
                <div className="relative aspect-[4/3.3] overflow-hidden rounded-[28px] bg-slate-100 shadow-[0_30px_60px_-30px_rgba(20,20,20,0.35)]">
                  <img src={hero} alt="Laptop displaying document and image workflows" className="absolute inset-0 h-full w-full object-cover object-center" />
                </div>
              </motion.div>
            </div>

            <ul className="mt-14 grid gap-x-8 gap-y-4 border-t border-slate-200 pt-8 text-sm font-semibold text-slate-700 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon className="text-[#E63946]" size={20} strokeWidth={1.7} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* JOURNEY */}
        <section className="bg-[#F6F6F7] py-16 lg:py-24">
          <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <motion.div {...reveal} className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px]">
                <img src={detail} alt="Documents and images being organized in a digital workspace" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
            </motion.div>
            <motion.div {...reveal} className="lg:col-span-6">
              <h2 className="font-serif font-bold leading-[1.06] tracking-[-0.02em] text-balance" style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)" }}>
                From messy files to finished work.
              </h2>
              <p className="mt-6 max-w-xl leading-[1.7] text-slate-600">
                The same workspace covers the full document journey: organize pages, convert formats, protect sensitive information, and use AI when you need answers from a file.
              </p>
              <ul className="mt-8 border-t border-slate-300">
                {journey.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-slate-300 py-4 font-medium">
                    <Check className="mt-1 shrink-0 text-[#E63946]" size={18} strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* DEMOS */}
        <section id="demos" className="scroll-mt-28 bg-white py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div {...reveal} className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="font-serif font-bold leading-[1.06] tracking-[-0.02em]" style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)" }}>
                  See ZayroDocX in action.
                </h2>
                <p className="mt-3 text-slate-600">Watch real product demonstrations from the ZayroDocX application.</p>
              </div>
              <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 font-semibold text-[#C62F3B] hover:underline underline-offset-4 ${focusRing}`}>
                Try the live product <ArrowUpRight size={16} />
              </a>
            </motion.div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-slate-100 shadow-[0_24px_50px_-30px_rgba(20,20,20,0.35)]">
                  <video key={demo.video} controls playsInline preload="metadata" poster={demo.poster} aria-label={`${demo.title} product demonstration`} className="aspect-video w-full bg-slate-100 object-contain">
                    <source src={demo.video} type="video/mp4" />
                    Your browser does not support video.
                  </video>
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a demonstration">
                  {demos.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveDemo(index)}
                      aria-pressed={activeDemo === index}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${focusRing} ${
                        activeDemo === index ? "bg-[#141414] text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
                <h3 className="mt-8 font-serif text-3xl font-bold leading-tight tracking-[-0.01em] lg:text-4xl">{demo.headline}</h3>
                <p className="mt-4 leading-[1.7] text-slate-600">{demo.body}</p>
                <a href="/zayrodocx/overview.mp4" target="_blank" rel="noopener noreferrer" className={`mt-8 inline-flex w-fit items-center gap-2 text-sm font-bold underline decoration-[#E63946] decoration-2 underline-offset-4 ${focusRing}`}>
                  <Play size={16} /> Watch the full overview video
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* TOOLS */}
        <section id="tools" className="scroll-mt-24 border-t border-slate-200 bg-white py-16 lg:py-24">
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
              <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 font-bold text-[#C62F3B] hover:underline underline-offset-4 ${focusRing}`}>
                Open the full app <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* STEPS */}
        <section className="bg-white py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.h2 {...reveal} className="font-serif font-bold leading-[1.06] tracking-[-0.02em]" style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)" }}>
              Three steps from file to result.
            </motion.h2>
            <ol className="mt-10 grid border-t border-slate-300 md:grid-cols-3">
              {steps.map((step, i) => (
                <motion.li
                  key={step.title}
                  {...reveal}
                  transition={{ duration: 0.55, delay: i * 0.07, ease: EASE }}
                  className="py-8 md:pr-8 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-8 border-slate-300"
                >
                  <span className="font-serif text-5xl font-bold leading-none text-[#E63946]">{i + 1}</span>
                  <h3 className="mt-5 font-serif text-2xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-slate-600">{step.body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
