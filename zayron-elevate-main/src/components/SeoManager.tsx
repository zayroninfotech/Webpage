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
