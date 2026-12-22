import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Box, Layers3 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectShowcase, type ProjectPreview } from "@/components/ProjectShowcase";
import imgDocX from "@/assets/prod-zayrodocx.png";
import imgConnect from "@/assets/zayroconnect-card.webp";
import imgDeck from "@/assets/zayrodeck-card.webp";
import imgInvoice from "@/assets/zayroinvoice-card.webp";
import imgPlay from "@/assets/zayroplay-card.webp";
import imgAcademy from "@/assets/zayroacademy-card-v2.png";
import stackIcon from "@/assets/zayrostack-icon.png";
import stackGameplay from "@/assets/zayrostack-gameplay.jpg";
import stackModes from "@/assets/zayrostack-modes.jpg";
import pharmaLogx from "@/assets/pharma-logx-v2.webp";
import pharmaQvault from "@/assets/pharma-qvault-v2.webp";
import pharmaOcr from "@/assets/pharma-ocr-v2.webp";
import pharmaSentra from "@/assets/pharma-sentra-v2.webp";
import pharmaTrack from "@/assets/pharma-track-v2.webp";
import pharmaTrackx from "@/assets/pharma-trackx-v2.webp";
import pharmaXtracker from "@/assets/pharma-xtracker-v2.webp";
import pharmaAuditor from "@/assets/pharma-auditor-v2.webp";
import mobileApp0 from "@/assets/com-farmitra.png";
import mobileApp1 from "@/assets/com-praja-mitra.png";
import mobileApp2 from "@/assets/com-zayron-spacefighter.png";
import mobileApp3 from "@/assets/com-zayron-zayro_authenticator.png";
import mobileApp4 from "@/assets/com-zayron-mananetha.png";
import "./projects.css";

type Product = ProjectPreview & {
  description: string;
  features: string[];
  status: "Live" | "In progress";
  contain?: boolean;
};

const currentProducts: Product[] = [
  {
    name: "ZayroDocX", category: "Document intelligence", status: "Live",
    description: "An all-in-one AI-powered workspace for PDF, image and document intelligence. Create, convert, edit and secure documents, extract information with OCR, and simplify document workflows with intelligent AI tools.",
    image: imgDocX, features: ["39 tools", "OCR", "AI assistance"], href: "/projects/zayrodocx",
  },
  {
    name: "ZayroConnect", category: "Human resources", status: "Live",
    description: "A centralized HRMS for employee records, attendance, leave, payroll, performance and workforce analytics.",
    image: imgConnect, features: ["HRMS", "Payroll", "Attendance"], href: "/projects/zayroconnect",
  },
  {
    name: "ZayroDeck", category: "Secure collaboration", status: "Live",
    description: "Secure file sharing, controlled access and document collaboration in one centralized workspace.",
    image: imgDeck, features: ["File sharing", "Access control", "Teams"], href: "/projects/zayrodeck",
  },
  {
    name: "ZayroInvoice", category: "Business operations", status: "Live",
    description: "Create professional invoices, manage customers, track payments and organize billing in one workspace.",
    image: imgInvoice, features: ["Invoicing", "Payments", "Reporting"], href: "/projects/zayroinvoice",
  },
  {
    name: "ZayroPlay", category: "Interactive products", status: "Live",
    description: "An interactive gaming platform for exploring games and engaging digital experiences, built by Zayron Infotech.",
    image: imgPlay, features: ["Interactive", "In-house", "Product engineering"], href: "/projects/zayroplay",
  },
  {
    name: "ZayroAcademy", category: "Learning", status: "Live",
    description: "Structured learning, practical exercises, student evaluation and guidance for career-focused skill development.",
    image: imgAcademy, features: ["Learn", "Practice", "Get evaluated"], href: "/projects/zayroacademy",
  },
  {
    name: "ZayroStack", category: "Android game", status: "Live",
    description: "Tap to drop each block and build a tower. Clear 50 Classic levels or beat your best height in Endless mode.",
    image: (
      <div className="projects-stack-art" role="img" aria-label="ZayroStack’s rainbow tower, gameplay and game modes">
        <img src={stackIcon} alt="" draggable={false} loading="lazy" />
        <img src={stackGameplay} alt="" draggable={false} loading="lazy" />
        <img src={stackModes} alt="" draggable={false} loading="lazy" />
      </div>
    ),
    features: ["Classic", "Challenge", "Endless"],
    store: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.zayrostack",
  },
  {"name": "Farm Mitra", "category": "Aquaculture management", "status": "Live", "description": "Farm Mitra – Smart Fish & Prawn Farming Management", "features": [], "store": "Google Play", "href": "https://play.google.com/store/apps/details?id=com.farmitra", image: mobileApp0, contain: true},
  {"name": "Praja Mitra", "category": "Community services", "status": "Live", "description": "Your community app for blood donors, jobs, news, services and more.", "features": [], "store": "Google Play", "href": "https://play.google.com/store/apps/details?id=com.praja.mitra", image: mobileApp1, contain: true},
  {"name": "Zayro Spacefighter", "category": "Android game", "status": "Live", "description": "Arcade space shooter. Chain combos, grab power-ups and beat five bosses.", "features": [], "store": "Google Play", "href": "https://play.google.com/store/apps/details?id=com.zayron.spacefighter", image: mobileApp2, contain: true},
  {"name": "Zayro Authenticator", "category": "Account security", "status": "Live", "description": "Secure two-factor codes for all your accounts, backed up to your Zayro account.", "features": [], "store": "Google Play", "href": "https://play.google.com/store/apps/details?id=com.zayron.zayro_authenticator", image: mobileApp3, contain: true},
  {"name": "Mana Netha", "category": "News & creativity", "status": "Live", "description": "Get the latest political news, updates, edit photos and create posters.", "features": [], "store": "Google Play", "href": "https://play.google.com/store/apps/details?id=com.zayron.mananetha", image: mobileApp4, contain: true},
];

export const pharmaConcepts = [
  {
    name: "ZayroLogX", category: "Regulated operations", image: pharmaLogx,
    description: "Electronic GMP equipment logbooks for usage, assignments, maintenance, approvals, audit trails and inspection-ready reporting.",
    features: ["eLogbooks", "Equipment", "Audit trail"],
    objective: "Make plant and laboratory execution paperless, controlled and traceable.", keyAreas: ["Electronic logbooks", "Digital forms", "Equipment inventory", "Task scheduling", "Audit trails"], workflow: ["Register equipment", "Assign tasks", "Complete eLogs", "Review and sign", "Monitor records"],
  },
  {
    name: "ZayroQVault", category: "Controlled documents", image: pharmaQvault,
    description: "A secure document workflow for creation, review, approval, electronic signatures and retrieval, with version and audit history.",
    features: ["Review & approval", "E-signatures", "Document vault"],
    objective: "Keep regulated documents secure, traceable and easy to retrieve.", keyAreas: ["Document upload", "Multilevel approval", "Electronic signatures", "Version control", "Audit trail"], workflow: ["Upload document", "Route to reviewers", "Resolve comments", "Apply signatures", "Store and retrieve"],
  },
  {
    name: "Zayro OCR Engine", category: "Document extraction", image: pharmaOcr,
    description: "Extract text, tables and fields from scanned and digital files, then review and export structured results for connected systems.",
    features: ["OCR", "Human review", "Structured export"],
    objective: "Turn unstructured documents into searchable, validated data with less manual entry.", keyAreas: ["Bulk upload", "Image preprocessing", "Text recognition", "Field extraction", "Review and export"], workflow: ["Upload files", "Recognize text", "Extract fields", "Validate results", "Export data"],
  },
  {
    name: "ZayroSentra", category: "Data integrity", image: pharmaSentra,
    description: "Bring GxP audit trails together, flag unusual activity through configurable rules and route findings through investigation.",
    features: ["Audit trails", "Anomaly alerts", "CAPA tracking"],
    objective: "Improve oversight of audit trails and data integrity across connected systems.", keyAreas: ["GxP integration", "Audit collection", "Review rules", "ALCOA+ checks", "Investigation"], workflow: ["Connect systems", "Collect events", "Flag anomalies", "Investigate", "Approve and report"],
  },
  {
    name: "ZayroTrack", category: "Product traceability", image: pharmaTrack,
    description: "Assign serialized identifiers and dynamic codes, record supply-chain movements and support authentication and recalls.",
    features: ["Serialization", "Track & trace", "Verification"],
    objective: "Improve product visibility and support anti-counterfeit and recall activity.", keyAreas: ["Serialization", "Dynamic QR codes", "Aggregation", "Movement scans", "Recall tracking"], workflow: ["Create codes", "Apply at packaging", "Scan movements", "Verify identity", "Trace recalls"],
  },
  {
    name: "ZayroTrackX", category: "API material traceability", image: pharmaTrackx,
    description: "Identify API batches and packaging units, record partner transfers and verify materials from manufacture to receipt.",
    features: ["Batch lineage", "QR identification", "Receiving checks"],
    objective: "Track and verify API materials from manufacture through final receipt.", keyAreas: ["Manufacturer registration", "Batch management", "QR labels", "Warehouse events", "Receiving checks"], workflow: ["Register batch", "Generate labels", "Record dispatch", "Scan transfers", "Verify material"],
  },
  {
    name: "ZayroX-Tracker", category: "Vendor & asset records", image: pharmaXtracker,
    description: "Manage vendor qualification, procurement, contracts, asset assignments, maintenance and calibration history together.",
    features: ["Vendor records", "Asset inventory", "Maintenance"],
    objective: "Give teams clear ownership and history for vendors and assets.", keyAreas: ["Vendor onboarding", "Qualification", "Contracts and SLAs", "Asset tagging", "Maintenance"], workflow: ["Register records", "Review qualifications", "Assign assets", "Schedule upkeep", "Track status"],
  },
  {
    name: "ZayroAI Document Auditor", category: "AI-assisted review", image: pharmaAuditor,
    description: "Classify regulated documents, highlight gaps and inconsistencies, and link findings to source evidence for qualified review.",
    features: ["Document checks", "Source evidence", "Reviewer control"],
    objective: "Make document audits more consistent while qualified reviewers keep final decisions.", keyAreas: ["Classification", "OCR extraction", "AI analysis", "Checklist checks", "Reviewer decisions"], workflow: ["Upload documents", "Extract content", "Run audit checks", "Verify findings", "Approve report"],
  },
].map((product) => ({
  ...product,
  href: `/projects/solutions/${product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
}));

const showcaseProjects = [...currentProducts, ...pharmaConcepts];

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
          <h1 id="projects-heading">Ideas built.<br /><em>Products in motion.</em></h1>
          <p className="projects-hero__intro">From everyday business tools to mobile apps and games, explore what we build, use and bring to market.</p>
          <div className="projects-hero__actions">
            <button type="button" onClick={() => showTab("products")} className="projects-button projects-button--primary">Explore products <ArrowDown size={17} /></button>
            <Link to="/contact" className="projects-button projects-button--outline">Talk to our team <ArrowUpRight size={17} /></Link>
          </div>
          <nav className="projects-hero__index" aria-label="Portfolio sections">
            <button type="button" onClick={() => showTab("products")}><strong>01</strong><span>Current products</span><ArrowUpRight size={17} /></button>
            <button type="button" onClick={() => showTab("solutions")}><strong>02</strong><span>Pharma concepts</span><ArrowUpRight size={17} /></button>
          </nav>
        </div>
        <div className="projects-hero__gallery">
          <div className="projects-hero__gallery-heading"><span>Explore the Zayron ecosystem</span><span>Product showcase</span></div>
          <ProjectShowcase projects={showcaseProjects} />
          
        </div>
      </section>

      <div id="portfolio-view" className={'projects-switcher-shell ' + (activeTab === "solutions" ? "projects-switcher-shell--dark" : "")}>
        <div className="projects-container">
          <div className="projects-switcher" role="group" aria-label="Portfolio view">
            <button type="button" className={activeTab === "products" ? "is-active" : ""} aria-pressed={activeTab === "products"} onClick={() => showTab("products")}><Box size={20} strokeWidth={2.1} /> Products</button>
            <button type="button" className={activeTab === "solutions" ? "is-active" : ""} aria-pressed={activeTab === "solutions"} onClick={() => showTab("solutions")}><Layers3 size={20} strokeWidth={2.1} /> Pharma Products</button>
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
              <ProductLink href={product.href} className="projects-card" key={product.name}>
                <div className="projects-card__image">
                  {typeof product.image === "string" ? (
                    <img src={product.image} alt={`${product.name} product illustration`} loading="lazy" className={product.contain ? "is-contained" : ""} />
                  ) : product.image}
                  <span className="projects-card__number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="projects-card__body">
                  <div className="projects-card__meta"><span>{product.category}</span></div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  {product.store && (
                    <span className="projects-card__store">
                      Get it on {product.store} <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  )}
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
          </div>
          <div className="projects-concept-grid">
            {pharmaConcepts.map((product, index) => (
              <Link className="projects-concept" to={product.href} key={product.name}>
                <div className="projects-concept__image"><img src={product.image} alt={`${product.name} regulated workflow illustration`} loading="lazy" /></div>
                <div className="projects-concept__body">
                  <div className="projects-concept__top"><span>{String(index + 1).padStart(2, "0")} / {String(pharmaConcepts.length).padStart(2, "0")}</span></div>
                  <p className="projects-card__category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  
                </div>
              </Link>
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




