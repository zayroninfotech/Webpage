import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, BadgeCheck, FileImage,
  FileText, Gift, Image as ImageIcon, Layers3, LockKeyhole, ScanText,
  ShieldCheck, Sparkles, WandSparkles, Combine, Scissors,
  Trash2, Files, FileArchive, FilePlus2, RotateCw, ListOrdered, PenLine,
  KeyRound, EyeOff, FileInput, Presentation, Table2, FileOutput,
  ImageDown, ScanSearch, Scaling,
  Rocket, ArrowUpRight, Info, Target, CloudUpload, Settings2, Cog, Download, FileCheck2, FlaskConical, Factory, UsersRound, Landmark,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { tools } from "@/data/zayrodocxTools";
import heroImage from "@/assets/zayrodocx-user-hero-alpha.webp";
import "./zayrodocx-v4.css";
import "./zayrodocx-redesign.css";
import "./zayrodocx-tools-refresh.css";
import "./zayrodocx-tools-reference.css";
import "./zayrodocx-hero-reference.css";
import "./zayrodocx-workspace-hero.css";
import "./zayrodocx-overview.css";

const appUrl = "https://zayrodocx.com/";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ef2f42]";

const categories = [
  { label: "PDF Management", color: "red", icon: FileText, names: ["Merge PDF", "Split PDF", "Remove Pages", "Extract Pages"] },
  { label: "PDF Optimization", color: "green", icon: BadgeCheck, names: ["Compress PDF", "Image to PDF"] },
  { label: "PDF Editing", color: "purple", icon: WandSparkles, names: ["Rotate PDF", "Add Page Numbers", "Sign PDF"] },
  { label: "PDF Security", color: "blue", icon: LockKeyhole, names: ["Protect PDF", "Unlock PDF", "Redact PDF"] },
  { label: "Convert to PDF", color: "orange", icon: FileText, names: ["Word to PDF", "PowerPoint to PDF", "Excel to PDF"] },
  { label: "Convert from PDF", color: "sky", icon: FileImage, names: ["PDF to JPG", "PDF to Word", "PDF to Excel"] },
  { label: "AI & Document Intelligence", color: "violet", icon: Sparkles, names: ["OCR PDF", "AI Summarizer"] },
  { label: "Image Studio", color: "pink", icon: ImageIcon, names: ["Compress Image", "Resize Image"] },
];

const featuredToolNames = new Set(categories.flatMap((category) => category.names));
const featuredTools = tools.filter((tool) => featuredToolNames.has(tool.name));
const showTool = (name: string) => featuredTools.find((tool) => tool.name === name);

const toolIcons: Record<string, typeof FileText> = {
  "Merge PDF": Combine, "Split PDF": Scissors, "Remove Pages": Trash2,
  "Extract Pages": Files, "Compress PDF": FileArchive, "Image to PDF": FilePlus2,
  "Rotate PDF": RotateCw, "Add Page Numbers": ListOrdered, "Sign PDF": PenLine,
  "Protect PDF": LockKeyhole, "Unlock PDF": KeyRound, "Redact PDF": EyeOff,
  "Word to PDF": FileInput, "PowerPoint to PDF": Presentation, "Excel to PDF": Table2,
  "PDF to JPG": FileImage, "PDF to Word": FileOutput, "PDF to Excel": Table2,
  "OCR PDF": ScanSearch, "AI Summarizer": Sparkles,
  "Compress Image": ImageDown, "Resize Image": Scaling,
};

const overviewCapabilities = [
  { icon: ScanText, title: "OCR Engine", description: "Extract text from scanned PDFs and images.", tone: "red" },
  { icon: FileText, title: "PDF Tools", description: "Merge, split, compress, rotate and edit PDFs.", tone: "orange" },
  { icon: FileInput, title: "Convert Files", description: "Convert between PDF, Word, Excel, PPT and images.", tone: "blue" },
  { icon: Sparkles, title: "AI Summarizer", description: "Get quick and accurate summaries from long documents.", tone: "purple" },
  { icon: Table2, title: "Invoice Extractor", description: "Capture invoice details and export structured data.", tone: "green" },
  { icon: ImageIcon, title: "Image Tools", description: "Compress, resize, crop and enhance images.", tone: "sky" },
  { icon: ShieldCheck, title: "Security & Compliance", description: "Protect, unlock and redact sensitive documents.", tone: "violet" },
];

const overviewSteps = [
  { icon: CloudUpload, title: "Upload", detail: "Add a PDF, image or document file." },
  { icon: Settings2, title: "Choose a tool", detail: "Select the action and configure your options." },
  { icon: Cog, title: "Process", detail: "Run the selected conversion, edit or analysis." },
  { icon: FileCheck2, title: "Review", detail: "Check the result and make any needed adjustments." },
  { icon: Download, title: "Download", detail: "Save the finished file to your device." },
];

const overviewTeams = [
  { icon: FlaskConical, title: "Pharma & GxP" },
  { icon: Factory, title: "Manufacturing" },
  { icon: UsersRound, title: "HR & Operations" },
  { icon: Landmark, title: "Finance & Accounts" },
  { icon: ShieldCheck, title: "Quality & Compliance" },
];

export default function ZayroDocX() {
  const [activeToolFilter, setActiveToolFilter] = useState<"All" | "PDF Tools" | "Image Tools" | "AI Tools">("All");
  const visibleCategories = categories.filter((category) => activeToolFilter === "All" || (activeToolFilter === "Image Tools" ? category.label === "Image Studio" : activeToolFilter === "AI Tools" ? category.label === "AI & Document Intelligence" : !["Image Studio", "AI & Document Intelligence"].includes(category.label)));

  return (
    <div className="zdx-site">
      <Navbar />
      <main className="zdx-main">
        <section className="zdx-hero" aria-labelledby="zdx-title">
          <div className="zdx-wrap">
            <nav className="zdx-breadcrumb" aria-label="Breadcrumb"><Link to="/projects" className={focus}><ArrowLeft size={16} /> Projects</Link><span>/</span><strong>ZayroDocX</strong></nav>
            <div className="zdx-hero-grid">
              <div className="zdx-hero-copy">
                <p className="zdx-kicker">DOCUMENT WORKSPACE</p>
                <h1 id="zdx-title">Professional PDF<br />&amp; Image Tools <em>All in One Place</em></h1>
                <p>Merge, split, compress and convert PDFs. Edit documents, enhance images, and extract text with OCR — all in one place.</p>
                <a className={`zdx-button zdx-button-primary ${focus}`} href={appUrl} target="_blank" rel="noopener noreferrer"><span className="zdx-cta-icon"><Rocket size={18} aria-hidden="true" /></span><span>Get Started Free</span><ArrowUpRight className="zdx-cta-arrow" size={18} aria-hidden="true" /></a>
              </div>
              <div className="zdx-hero-art"><img src={heroImage} alt="Laptop showing PDF and image tools in the ZayroDocX workspace" /></div>
            </div>
          </div>
        </section>

        <section className="zdx-proof" aria-label="Product highlights"><div className="zdx-wrap zdx-proof-grid">
          <div><Layers3 aria-hidden="true" /><strong>22</strong><span>Tools Available</span></div>
          <div><Gift aria-hidden="true" /><strong>17</strong><span>Tools Free to Use</span></div>
          <div><ScanText aria-hidden="true" /><strong>AI OCR</strong><span>Document Intelligence</span></div>
        </div></section>

        <div className="zdx-ticker" aria-label="Product updates"><div className="zdx-wrap"><span>NEW</span><p>New tools added regularly</p><i /><p><ShieldCheck aria-hidden="true" />No account required for basic tools</p><i /><p><FileText aria-hidden="true" />PDF, Word, Excel, PPT support</p><i /><p><ScanText aria-hidden="true" />OCR for scanned documents</p></div></div>

        <section id="tools" className="zdx-tools" aria-labelledby="zdx-tools-title"><div className="zdx-wrap">
          <div className="zdx-heading"><div><p className="zdx-kicker">TOOLS &amp; FEATURES</p><h2 id="zdx-tools-title">Explore 22 Professional Tools</h2><p>A complete collection of PDF, image and AI tools to get more done, faster.</p></div><div className="zdx-tool-filters" role="group" aria-label="Filter tools">{(["All", "PDF Tools", "Image Tools", "AI Tools"] as const).map((filter) => <button key={filter} type="button" aria-pressed={activeToolFilter === filter} onClick={() => setActiveToolFilter(filter)} className={focus}>{filter === "All" ? <Layers3 aria-hidden="true" /> : filter === "PDF Tools" ? <FileText aria-hidden="true" /> : filter === "Image Tools" ? <ImageIcon aria-hidden="true" /> : <Sparkles aria-hidden="true" />}{filter === "All" ? "All (22)" : filter}</button>)}</div></div>
          <div className="zdx-tool-grid">{visibleCategories.map(({label,color,icon:Icon,names}) => <article className={`zdx-tool-card zdx-${color}`} key={label}><h3><Icon size={21} aria-hidden="true" /><span className="zdx-tool-card-title">{label}<small>{names.length} Tools</small></span></h3><ul>{names.map((name) => { const tool=showTool(name); const ToolIcon=toolIcons[name] || FileText; return tool ? <li key={name}><span className="zdx-tool-row"><ToolIcon className="zdx-tool-row-icon" size={16} aria-hidden="true" /><span className="zdx-tool-row-name">{name}</span></span></li> : null; })}</ul></article>)}</div>
        </div></section>

        <section className="zdx-overview" aria-labelledby="zdx-overview-title">
          <div className="zdx-wrap">
            <div className="zdx-overview-lead"><p>PRODUCT OVERVIEW</p><h2>Document work, made easier.</h2><span>Explore what ZayroDocX brings together—from everyday file tools to AI-powered document intelligence.</span></div>
            <div className="zdx-overview-intro">
              <article className="zdx-overview-panel">
                <div className="zdx-overview-panel-heading"><Info aria-hidden="true" /><h2 id="zdx-overview-title">About <span>ZayroDocX</span></h2></div>
                <p>ZayroDocX is an AI-powered document intelligence platform that brings PDF, image and document tools into one simple and secure workspace.</p>
                <ul><li>Process and manage documents online</li><li>Extract, convert and organize information</li><li>Use smart AI tools for better productivity</li></ul>
              </article>
              <article className="zdx-overview-panel">
                <div className="zdx-overview-panel-heading"><Target aria-hidden="true" /><h2>Purpose</h2></div>
                <p>Make document work simple, fast and intelligent for individuals and businesses.</p>
                <ul><li>Convert and edit documents easily</li><li>Extract key information with AI and OCR</li><li>Automate manual document tasks</li><li>Improve productivity and reduce time</li></ul>
              </article>
            </div>

            <div className="zdx-overview-block">
              <div className="zdx-overview-heading"><h2>Key Tools &amp; Features</h2><p>Everything you need to work with documents in one place.</p></div>
              <div className="zdx-overview-capabilities">{overviewCapabilities.map(({icon: Icon,title,description,tone}) => <div className={`zdx-overview-capability zdx-tone-${tone}`} key={title}><span className="zdx-overview-capability-icon"><Icon aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div>
            </div>

            <div className="zdx-key-areas zdx-overview-block">
              <div className="zdx-overview-heading"><h2>Key Areas</h2><p>Choose the part of your document workflow you want to simplify.</p></div>
              <div className="zdx-key-areas-grid">
                <article><span><FileText aria-hidden="true" /></span><small>01 / DOCUMENTS</small><h3>PDF management</h3><p>Merge, split, edit, compress and secure PDFs in one workspace.</p></article>
                <article><span><ImageIcon aria-hidden="true" /></span><small>02 / VISUALS</small><h3>Image tools</h3><p>Prepare images for sharing with compression, resizing and conversion.</p></article>
                <article><span><ScanText aria-hidden="true" /></span><small>03 / EXTRACTION</small><h3>OCR and data</h3><p>Read scanned content and turn document details into usable information.</p></article>
                <article><span><Sparkles aria-hidden="true" /></span><small>04 / INTELLIGENCE</small><h3>AI assistance</h3><p>Summarize long files and move through document tasks with less manual effort.</p></article>
              </div>
            </div>

            <div className="zdx-overview-bottom">
              <div className="zdx-overview-block">
                <div className="zdx-overview-heading"><h2>How It Works</h2><p>Upload, process and review your file in one simple flow.</p></div>
                <ol className="zdx-overview-steps">{overviewSteps.map(({icon: Icon,title,detail},index) => <li key={title}><div className="zdx-overview-step-top"><span className="zdx-overview-step-icon"><Icon aria-hidden="true" /></span><span className="zdx-overview-step-number">STEP {String(index + 1).padStart(2, "0")}</span></div><strong>{title}</strong><p>{detail}</p></li>)}</ol>
              </div>
              <div className="zdx-overview-block">
                <div className="zdx-overview-heading"><h2>Benefits</h2></div>
                <ul className="zdx-overview-benefits"><li>All document tools in one place</li><li>AI and OCR for smarter data extraction</li><li>Save time and reduce manual effort</li><li>Works in any modern browser</li><li>Secure and easy to use</li></ul>
              </div>
              <div className="zdx-overview-block">
                <div className="zdx-overview-heading"><h2>Ideal For</h2></div>
                <div className="zdx-overview-teams">{overviewTeams.map(({icon: Icon,title}) => <div key={title}><Icon aria-hidden="true" /><span>{title}</span></div>)}</div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
