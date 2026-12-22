import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, FileCheck2, Layers3, FileText, ShieldCheck, CalendarClock, QrCode, Users, Bell, BarChart3, Settings2, Search, ClipboardCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { pharmaConcepts } from "./Projects";
import "./pharma-solution.css";

const details: Record<string, { concept: string; areas: string[]; steps: string[] }> = {
  "zayrologx": {
    concept: "A centralized digital execution platform for pharmaceutical plants and laboratories. It replaces paper logbooks, forms, checklists, equipment records and scheduled activities with controlled electronic workflows. The system generates tasks, assigns owners and records multilevel approvals.",
    areas: ["Electronic logbooks (eLogs)", "Digital forms and checklists", "Equipment and instrument inventory", "Automated task scheduling", "Manufacturing activity execution", "Equipment maintenance", "Product changeover", "Cleaning and sanitation records", "Multilevel approvals", "QR equipment identification", "Electronic signatures and audit trails", "Compliance reports and dashboards"],
    steps: ["Register equipment and configure digital records", "Schedule activities and generate assigned tasks", "Scan equipment QR codes and complete forms or eLogs", "Submit entries for multilevel review and signature", "Store traceable records and monitor dashboards"],
  },
  "zayroqvault": {
    concept: "A centralized platform for controlled document creation, review, approval, electronic signing and secure storage. It tracks document versions, access, audit events and renewal dates.",
    areas: ["Document creation and upload", "Multilevel review and approval", "Electronic signatures", "Secure document vault", "Roles and permissions", "Version and expiry control", "Notifications", "Hash-chained audit trail"],
    steps: ["Upload and identify the document", "Route it to assigned reviewers", "Resolve comments and gain approval", "Apply electronic signatures", "Store, verify and retrieve the final record"],
  },
  "zayro-ocr-engine": {
    concept: "An OCR and AI platform that extracts text, tables and fields from scanned and digital documents. Users review the extracted data, correct errors and export structured results for business systems.",
    areas: ["Bulk document upload", "Image preprocessing", "OCR text recognition", "Table and field extraction", "Document classification", "Human review and correction", "Custom extraction templates", "Excel, CSV, JSON and searchable PDF export", "APIs and webhooks", "Summarization and translation"],
    steps: ["Upload PDFs, images or document batches", "Improve image quality and recognize text", "Classify files and extract fields and tables", "Review confidence, correct and validate data", "Export searchable files or structured datasets", "Send results to connected applications"],
  },
  "zayrosentra": {
    concept: "A central monitoring platform that collects audit trails and electronic data changes from GxP systems. Configurable rules highlight unusual activity and route findings through review, investigation and corrective action.",
    areas: ["GxP system integration", "Audit trail collection", "Automated review rules", "ALCOA+ data integrity checks", "Anomaly and deviation alerts", "Investigation management", "CAPA tracking", "Audit-ready reporting"],
    steps: ["Connect source systems", "Collect and normalize audit events", "Apply review rules and flag anomalies", "Investigate and document findings", "Approve actions and report status"],
  },
  "zayrotrack": {
    concept: "A product traceability platform that assigns serialized identifiers and dynamic QR codes. It records supply chain movements and lets authorized parties and consumers verify authenticity.",
    areas: ["Unique serialization", "Dynamic QR codes", "Product aggregation", "Manufacturing and packaging events", "Distributor and retail scans", "Product authentication", "EPCIS data exchange", "Recall and return tracking"],
    steps: ["Create serialized product codes", "Apply codes during packaging", "Scan movements across the supply chain", "Verify product identity at receipt or sale", "Trace affected units during a recall"],
  },
  "zayrotrackx": {
    concept: "A traceability platform for Active Pharmaceutical Ingredients. It identifies batches and packaging units with serialized QR codes, records movement between partners and supports authenticity checks at receipt.",
    areas: ["API manufacturer registration", "Batch and lot management", "Serialized QR generation", "Drum, bag and container ID", "Packaging aggregation", "Warehouse and distribution events", "Receiving verification", "Recall and reporting"],
    steps: ["Register manufacturer and API batch", "Generate QR labels for each packaging level", "Record packing and dispatch events", "Scan transfers and warehouse receipt", "Verify material and trace its history"],
  },
  "zayrox-tracker": {
    concept: "An integrated workspace for vendor qualification, procurement and organizational asset records. It tracks contracts, asset assignment, maintenance, calibration and lifecycle status.",
    areas: ["Vendor onboarding", "Qualification and requalification", "Contracts and SLAs", "Procurement and delivery", "Asset inventory and tagging", "Maintenance scheduling", "Calibration and repair", "Reports and notifications"],
    steps: ["Register vendor and asset records", "Review qualifications and contracts", "Assign and identify assets", "Schedule maintenance and calibration", "Track status, renewals and reports"],
  },
  "zayroai-document-auditor": {
    concept: "An auditing platform that classifies regulated documents and checks them for missing information, inconsistencies and rule violations. It links findings to source evidence for qualified reviewer decisions.",
    areas: ["Document classification", "OCR and data extraction", "AI document analysis", "Checklist-based checks", "Risk-classified findings", "Source-linked evidence", "Auditor review and correction", "Final audit report"],
    steps: ["Upload and classify documents", "Extract content and source references", "Run configurable audit checks", "Review and verify flagged findings", "Approve decisions and issue the report"],
  },
};


function areaIcon(area: string) {
  const text = area.toLowerCase();
  if (/qr|serial|tagging|container/.test(text)) return QrCode;
  if (/schedule|expiry|renewal/.test(text)) return CalendarClock;
  if (/signature|permission|secure|integrity/.test(text)) return ShieldCheck;
  if (/approval|review|check|qualification/.test(text)) return ClipboardCheck;
  if (/notification|alert/.test(text)) return Bell;
  if (/report|dashboard/.test(text)) return BarChart3;
  if (/vendor|manufacturer|auditor/.test(text)) return Users;
  if (/extract|recognition|analysis|classif/.test(text)) return Search;
  if (/maintenance|calibration|equipment|instrument/.test(text)) return Settings2;
  if (/document|form|log|record/.test(text)) return FileText;
  return Layers3;
}

export default function PharmaSolution() {
  const { slug } = useParams();
  const product = pharmaConcepts.find((item) => item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") === slug);
  const detail = slug ? details[slug] : undefined;

  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [slug]);

  if (!product || !detail) return <div className="ps-page"><Navbar /><main className="ps-missing"><h1>Solution not found</h1><Link to="/projects#pharma-concepts">View all solutions <ArrowRight size={18}/></Link></main><Footer /></div>;

  return <div className="ps-page"><Navbar /><main>
    <section className="ps-hero"><div className="ps-shell"><div className="ps-hero-grid"><div className="ps-hero-copy"><p className="ps-eyebrow">PHARMA SOLUTION / {product.category.toUpperCase()}</p><h1>{product.name}</h1><p className="ps-lead">{product.description}</p><div className="ps-hero-rule"/><p className="ps-objective-label">CORE OBJECTIVE</p><p className="ps-objective">{product.objective}</p></div><div className="ps-hero-image"><img src={product.image} alt={`${product.name} concept illustration`} /></div></div></div></section>
    <section className="ps-about ps-section"><div className="ps-shell ps-about-grid"><div><p className="ps-eyebrow">THE CONCEPT</p><h2>Designed for<br/><span>regulated work.</span></h2></div><p>{detail.concept}</p></div></section>
    <section className="ps-areas ps-section"><div className="ps-shell"><div className="ps-section-heading"><div><p className="ps-eyebrow">CAPABILITIES</p><h2>Key areas<span>.</span></h2></div><p>Connected functions that support the solution's day-to-day workflow.</p></div><div className="ps-area-grid">{detail.areas.map((area, index)=>{const Icon = areaIcon(area);return <article className="ps-area" key={area}><span className="ps-area-icon"><Icon size={21} aria-hidden="true"/></span><span className="ps-area-index">{String(index+1).padStart(2,"0")}</span><h3>{area}</h3></article>})}</div></div></section>
    <section className="ps-workflow ps-section"><div className="ps-shell"><div className="ps-section-heading"><div><p className="ps-eyebrow">OPERATING METHOD</p><h2>How it works<span>.</span></h2></div><p>From the initial record to review and reporting, each stage has a clear purpose.</p></div><div className="ps-step-grid">{detail.steps.map((step,index)=><article className="ps-step" key={step}><div className="ps-step-top"><span>STEP {String(index+1).padStart(2,"0")}</span><FileCheck2 size={23}/></div><h3>{step}</h3>{index < detail.steps.length-1 && <ArrowRight className="ps-step-arrow" size={18} aria-hidden="true"/>}</article>)}</div></div></section>
  </main><Footer /></div>;
}
