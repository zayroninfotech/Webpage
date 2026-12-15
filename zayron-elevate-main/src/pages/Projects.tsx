import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Layers3 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import heroImg from "@/assets/projects-hero-dark-wide.webp";
import heroImgMobile from "@/assets/projects-hero-dark-mobile.webp";
import imgDocX from "@/assets/prod-zayrodocx.png";
import imgConnect from "@/assets/prod-zayroconnect.png";
import imgDeck from "@/assets/prod-zayrodeck.png";
import imgInvoice from "@/assets/prod-zayro-invoice.png";
import imgPlay from "@/assets/prod-zayroplay.png";
import imgLogX from "@/assets/prod-zayrologx.png";
import imgAcademy from "@/assets/prod-zayroacademy.png";
import imgQVault from "@/assets/product-qvault-concept.webp";
import imgOcr from "@/assets/product-ocr-engine-concept.webp";
import imgSentra from "@/assets/product-sentra-concept.webp";
import imgTrack from "@/assets/product-track-concept.webp";
import imgTrackX from "@/assets/product-trackx-concept.webp";
import imgXTracker from "@/assets/product-x-tracker-concept.webp";
import imgAuditor from "@/assets/product-document-auditor-concept.webp";
import "./projects.css";

type Product = {
  name: string;
  category: string;
  description: string;
  image: string;
  features: string[];
  status: "Live" | "In progress";
  href?: string;
  contain?: boolean;
};

const currentProducts: Product[] = [
  {
    name: "ZayroDocX", category: "Document intelligence", status: "Live",
    description: "One browser workspace for 39 PDF, image and AI tools. Merge, convert, edit and protect files, extract text with OCR, and get help understanding documents.",
    image: imgDocX, features: ["39 tools", "OCR", "AI assistance"], href: "/projects/zayrodocx",
  },
  {
    name: "ZayroConnect", category: "Human resources", status: "Live",
    description: "An HR management platform covering employee records, payroll, attendance, compliance and the wider employee lifecycle.",
    image: imgConnect, features: ["HRMS", "Payroll", "Attendance"], href: "https://zayroconnect.tech/",
  },
  {
    name: "ZayroDeck", category: "Secure collaboration", status: "Live",
    description: "Controlled file sharing for teams, with secure access, document distribution and collaborative workflows.",
    image: imgDeck, features: ["File sharing", "Access control", "Teams"], href: "https://zayrodesk.tech/",
  },
  {
    name: "ZayroInvoice", category: "Business operations", status: "Live",
    description: "Create professional invoices, track payments and simplify billing and reporting for growing businesses.",
    image: imgInvoice, features: ["Invoicing", "Payments", "Reporting"], href: "https://zayroinvoice.com/",
  },
  {
    name: "ZayroPlay", category: "Interactive products", status: "Live",
    description: "An in-house interactive application that demonstrates Zayron’s product engineering and software delivery capabilities.",
    image: imgPlay, features: ["Interactive", "In-house", "Product engineering"], href: "https://zayroplay.com/games/",
  },
  {
    name: "ZayroLogX", category: "Regulated operations", status: "In progress",
    description: "Electronic GMP equipment logbooks for usage, assignments, maintenance, approvals, audit trails and inspection-ready reporting.",
    image: imgLogX, features: ["eLogbooks", "Equipment", "Audit trail"], contain: true,
  },
  {
    name: "ZayroAcademy", category: "Learning", status: "Live",
    description: "Practical video lessons, notes, exercises, chapter exams and verifiable certificates for career-focused learning.",
    image: imgAcademy, features: ["Courses", "Practice", "Certificates"], href: "https://zayroacademy.tech/", contain: true,
  },
];

const pharmaConcepts = [
  {
    name: "ZayroQVault", category: "Controlled documents", image: imgQVault,
    description: "A secure document workflow for creation, review, approval, electronic signatures and retrieval, with version and audit history.",
    features: ["Review & approval", "E-signatures", "Document vault"],
  },
  {
    name: "Zayro OCR Engine", category: "Document extraction", image: imgOcr,
    description: "Extract text, tables and fields from scanned and digital files, then review and export structured results for connected systems.",
    features: ["OCR", "Human review", "Structured export"],
  },
  {
    name: "ZayroSentra", category: "Data integrity", image: imgSentra,
    description: "Bring GxP audit trails together, flag unusual activity through configurable rules and route findings through investigation.",
    features: ["Audit trails", "Anomaly alerts", "CAPA tracking"],
  },
  {
    name: "ZayroTrack", category: "Product traceability", image: imgTrack,
    description: "Assign serialized identifiers and dynamic codes, record supply-chain movements and support authentication and recalls.",
    features: ["Serialization", "Track & trace", "Verification"],
  },
  {
    name: "ZayroTrackX", category: "API material traceability", image: imgTrackX,
    description: "Identify API batches and packaging units, record partner transfers and verify materials from manufacture to receipt.",
    features: ["Batch lineage", "QR identification", "Receiving checks"],
  },
  {
    name: "ZayroX-Tracker", category: "Vendor & asset records", image: imgXTracker,
    description: "Manage vendor qualification, procurement, contracts, asset assignments, maintenance and calibration history together.",
    features: ["Vendor records", "Asset inventory", "Maintenance"],
  },
  {
    name: "ZayroAI Document Auditor", category: "AI-assisted review", image: imgAuditor,
    description: "Classify regulated documents, highlight gaps and inconsistencies, and link findings to source evidence for qualified review.",
    features: ["Document checks", "Source evidence", "Reviewer control"],
  },
];

const ProductLink = ({ href, children, className }: { href: string; children: React.ReactNode; className: string; key?: React.Key }) =>
  href.startsWith("/") ? (
    <Link to={href} className={className}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  );

const Projects = () => {
  const [activeTab, setActiveTab] = useState<"products" | "solutions">(
    () => window.location.hash === "#pharma-concepts" ? "solutions" : "products"
  );

  const showTab = (tab: "products" | "solutions") => {
    setActiveTab(tab);
    window.history.replaceState(null, "", tab === "products" ? "#current-products" : "#pharma-concepts");
    requestAnimationFrame(() => document.getElementById("portfolio-view")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
  <div className="projects-page">
    <Navbar />
    <main>
      <section className="projects-hero" aria-labelledby="projects-heading">
        <div className="projects-hero__copy">
          <p className="projects-kicker"><span /> ZAYRON PRODUCT PORTFOLIO</p>
          <h1 id="projects-heading">Products for <em>real work.</em></h1>
          <p className="projects-hero__intro">Explore the products Zayron builds for everyday business and the ideas it is developing for regulated operations.</p>
          <div className="projects-hero__actions">
            <button type="button" onClick={() => showTab("products")} className="projects-button projects-button--primary">Explore products <ArrowDown size={17} /></button>
            <Link to="/contact" className="projects-button projects-button--outline">Talk to our team <ArrowUpRight size={17} /></Link>
          </div>
          <nav className="projects-hero__index" aria-label="Portfolio sections">
            <button type="button" onClick={() => showTab("products")}><strong>01</strong><span>Current products</span><ArrowUpRight size={17} /></button>
            <button type="button" onClick={() => showTab("solutions")}><strong>02</strong><span>Pharma concepts</span><ArrowUpRight size={17} /></button>
          </nav>
        </div>
        <div className="projects-hero__visual">
          <picture>
            <source media="(max-width: 850px)" srcSet={heroImgMobile} />
            <img src={heroImg} alt="Dark technology workspace with a product dashboard on a desktop monitor" />
          </picture>
          <span className="projects-hero__visual-label">PRODUCTS / PLATFORMS / WORKFLOWS</span>
        </div>
      </section>

      <div id="portfolio-view" className={'projects-switcher-shell ' + (activeTab === "solutions" ? "projects-switcher-shell--dark" : "")}>
        <div className="projects-container">
          <div className="projects-switcher" role="group" aria-label="Portfolio view">
            <button type="button" className={activeTab === "products" ? "is-active" : ""} aria-pressed={activeTab === "products"} onClick={() => showTab("products")}><Box size={20} strokeWidth={2.1} /> Our Products</button>
            <button type="button" className={activeTab === "solutions" ? "is-active" : ""} aria-pressed={activeTab === "solutions"} onClick={() => showTab("solutions")}><Layers3 size={20} strokeWidth={2.1} /> Our Solutions</button>
          </div>
        </div>
      </div>

      {activeTab === "products" && (
      <section id="current-products" className="projects-section projects-section--current" aria-labelledby="current-heading">
        <div className="projects-container">
          <div className="projects-section-heading">
            <div><p className="projects-kicker"><span /> 01 / CURRENT PORTFOLIO</p><h2 id="current-heading">Built and in use</h2></div>
            
          </div>

          <div className="projects-current-grid">
            {currentProducts.map((product, index) => (
              <ProductLink href={product.href ?? "/contact"} className="projects-card" key={product.name}>
                <div className="projects-card__image">
                  <img src={product.image} alt={`${product.name} product illustration`} loading="lazy" className={product.contain ? "is-contained" : ""} />
                  <span className="projects-card__number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="projects-card__body">
                  <div className="projects-card__meta"><span>{product.category}</span></div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
              </ProductLink>
            ))}
          </div>
        </div>
      </section>
      )}

      {activeTab === "solutions" && (
      <section id="pharma-concepts" className="projects-section projects-section--concepts" aria-labelledby="concepts-heading">
        <div className="projects-container">
          <div className="projects-section-heading projects-section-heading--dark">
            <div><p className="projects-kicker"><span /> 02 / PHARMA PRODUCT CONCEPTS</p><h2 id="concepts-heading">Designed for regulated work</h2></div>
            <p>Seven ideas for document control, data integrity and traceability. Concept imagery illustrates each proposed workflow.</p>
          </div>
          <div className="projects-concept-grid">
            {pharmaConcepts.map((product, index) => (
              <article className="projects-concept" key={product.name}>
                <div className="projects-concept__image"><img src={product.image} alt={`Concept illustration for ${product.name}`} loading="lazy" /></div>
                <div className="projects-concept__body">
                  <div className="projects-concept__top"><span>{String(index + 1).padStart(2, "0")} / 07</span><span>CONCEPT</span></div>
                  <p className="projects-card__category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="projects-concept__features">{product.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
                  <Link to="/contact" className="projects-text-link">Discuss this concept <ArrowUpRight size={17} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      )}

    </main>
    <Footer />
  </div>
  );
};

export default Projects;

