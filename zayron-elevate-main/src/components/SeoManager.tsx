import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://zayron.in";

const META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Zayron Infotech Pvt. Ltd. | AI Products, Software & IT Solutions in Kakinada",
    description:
      "Zayron Infotech is a product-driven technology company in Kakinada, India, building AI-powered platforms, enterprise applications and scalable software solutions.",
  },
  "/about": {
    title: "About Us | Zayron Infotech Pvt. Ltd.",
    description:
      "Learn about Zayron Infotech, our mission, team and approach to building intelligent digital products and technology solutions from Kakinada, India.",
  },
  "/services": {
    title: "Services | IT Consulting, Software Testing, VAPT & Staffing | Zayron Infotech",
    description:
      "Explore Zayron Infotech services: IT consulting, software development, computer system validation, software testing, VAPT cybersecurity and staffing solutions.",
  },
  "/academic": {
    title: "Academic Programs & Training | Zayron Infotech",
    description:
      "Industry-focused academic programs, internships and training from Zayron Infotech to help students and professionals build job-ready technology skills.",
  },
  "/why-choose-us": {
    title: "Why Choose Zayron Infotech | Trusted Technology Partner",
    description:
      "Find out why businesses choose Zayron Infotech: product expertise, quality delivery, security-first engineering and dependable long-term support.",
  },
  "/projects": {
    title: "Our Products & Projects | Zayron Infotech",
    description:
      "Browse products and projects built by Zayron Infotech, including AI-powered platforms and enterprise applications.",
  },
  "/projects/zayrodocx": {
    title: "ZayroDocX | Document Management Product by Zayron Infotech",
    description:
      "ZayroDocX is a document management product from Zayron Infotech designed to organise, process and secure business documents.",
  },
  "/projects/zayroconnect": {
    title: "ZayroConnect | Human Resource Management System by Zayron Infotech",
    description:
      "ZayroConnect brings employee records, attendance, leave, payroll, performance and HR analytics together in one digital workspace.",
  },
  "/projects/zayrodeck": {
    title: "ZayroDeck | Secure File Sharing & Collaboration by Zayron Infotech",
    description:
      "ZayroDeck brings secure file sharing, controlled access, document distribution and team collaboration into one centralized workspace.",
  },
  "/projects/zayroinvoice": {
    title: "ZayroInvoice | Smart Invoicing & Billing by Zayron Infotech",
    description:
      "ZayroInvoice helps businesses create professional invoices, manage customers, track payments and organize billing in one digital workspace.",
  },
  "/projects/zayroplay": {
    title: "ZayroPlay | Interactive Gaming Platform by Zayron Infotech",
    description:
      "Explore ZayroPlay, an interactive gaming platform showcasing engaging digital experiences and modern application engineering by Zayron Infotech.",
  },
  "/projects/zayroacademy": {
    title: "ZayroAcademy | Learning, Skill Development & Evaluation by Zayron Infotech",
    description:
      "Explore ZayroAcademy for structured learning, practical exercises, student evaluation, skill development and career guidance.",
  },
  "/projects/solutions/zayrologx": {
    title: "ZayroLogX | Pharma Solution by Zayron Infotech",
    description: "Explore ZayroLogX, a Zayron Infotech concept for electronic logbooks and digital execution.",
  },
  "/projects/solutions/zayroqvault": {
    title: "ZayroQVault | Pharma Solution by Zayron Infotech",
    description: "Explore ZayroQVault, a Zayron Infotech concept for controlled document workflows and e-signatures.",
  },
  "/projects/solutions/zayro-ocr-engine": {
    title: "Zayro OCR Engine | Pharma Solution by Zayron Infotech",
    description: "Explore Zayro OCR Engine, a Zayron Infotech concept for OCR and structured document extraction.",
  },
  "/projects/solutions/zayrosentra": {
    title: "ZayroSentra | Pharma Solution by Zayron Infotech",
    description: "Explore ZayroSentra, a Zayron Infotech concept for GxP audit trail and data integrity monitoring.",
  },
  "/projects/solutions/zayrotrack": {
    title: "ZayroTrack | Pharma Solution by Zayron Infotech",
    description: "Explore ZayroTrack, a Zayron Infotech concept for product serialization and traceability.",
  },
  "/projects/solutions/zayrotrackx": {
    title: "ZayroTrackX | Pharma Solution by Zayron Infotech",
    description: "Explore ZayroTrackX, a Zayron Infotech concept for API material traceability.",
  },
  "/projects/solutions/zayrox-tracker": {
    title: "ZayroX-Tracker | Pharma Solution by Zayron Infotech",
    description: "Explore ZayroX-Tracker, a Zayron Infotech concept for vendor and asset records.",
  },
  "/projects/solutions/zayroai-document-auditor": {
    title: "ZayroAI Document Auditor | Pharma Solution by Zayron Infotech",
    description: "Explore ZayroAI Document Auditor, a Zayron Infotech concept for AI-assisted regulated document review.",
  },
  "/contact": {
    title: "Contact Us | Zayron Infotech Pvt. Ltd., Kakinada",
    description:
      "Get in touch with Zayron Infotech in Kakinada, India for product demos, IT services, partnerships and support.",
  },
};

function setMeta(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const known = META[path];
    const url = `${SITE}${path === "/" ? "/" : path}`;

    const title = known ? known.title : "Page not found | Zayron Infotech";
    const description = known ? known.description : META["/"].description;

    document.title = title;

    const mk = (tag: string, key: string, name: string) => () => {
      const e = document.createElement(tag);
      e.setAttribute(key, name);
      return e;
    };

    setMeta('meta[name="description"]', mk("meta", "name", "description"), "content", description);
    setMeta('link[rel="canonical"]', mk("link", "rel", "canonical"), "href", url);
    setMeta('meta[property="og:title"]', mk("meta", "property", "og:title"), "content", title);
    setMeta('meta[property="og:description"]', mk("meta", "property", "og:description"), "content", description);
    setMeta('meta[property="og:url"]', mk("meta", "property", "og:url"), "content", url);
    setMeta('meta[name="twitter:title"]', mk("meta", "name", "twitter:title"), "content", title);
    setMeta('meta[name="twitter:description"]', mk("meta", "name", "twitter:description"), "content", description);
    // Keep unknown (404) URLs out of the index.
    setMeta('meta[name="robots"]', mk("meta", "name", "robots"), "content", known ? "index, follow" : "noindex, follow");
  }, [pathname]);

  return null;
}



