import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ChevronDown, Clock3, Mail, MapPin, Phone } from "lucide-react";
import "./footer.css";

const sections = [
  {
    heading: "Services",
    links: [
      ["Application Development", "/services#app-dev"],
      ["Quality Assurance & Testing", "/services#testing"],
      ["CSV & Regulatory Compliance", "/services#csv"],
      ["VAPT & Security Assessment", "/services#testing"],
      ["Enterprise Solutions", "/services#ai-products"],
      ["Digital Transformation", "/services#digital"],
      ["IT & Non-IT Staffing Solutions", "/services#digital"],
    ],
  },
  {
    heading: "Company",
    links: [
      ["About Us", "/about"],
      ["Why Choose Us", "/why-choose-us"],
      ["Projects & Products", "/projects"],
      ["Careers", "/contact"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    heading: "Academic",
    links: [
      ["Student Projects", "/academic#guidance"],
      ["Internships", "/academic#internships"],
      ["Training Programs", "/academic#training"],
      ["ZayroAcademy", "/projects/zayroacademy"],
    ],
  },
];


function FooterLinks({ heading, links }: (typeof sections)[number]) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  return (
    <nav aria-label={`Footer ${heading}`}>
      <h3>
        <span>{heading}</span>
        <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>
          {heading} <ChevronDown size={17} aria-hidden="true" />
        </button>
      </h3>
      <ul id={id} data-expanded={expanded}>
        {links.map(([name, path]) => (
          <li key={name}><Link to={path} onClick={() => setExpanded(false)}>{name}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

function backToTop() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
}

export const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer__inner site-footer__directory">
      <div className="site-footer__identity">
        <Link to="/" className="site-footer__brand" aria-label="Zayron Infotech home">
          <img src="/logo1_cropped.png" alt="" loading="lazy" />
          <span className="site-footer__brand-copy"><span>Zayron <b>Infotech</b></span><small>Products &middot; Technology &middot; Business Solutions</small></span>
        </Link>
        <p>We build software for businesses and help teams test, secure and manage their systems.</p>
        <address>
          <MapPin size={17} aria-hidden="true" />
          <span>8 2 15 1T1, GANDHINAGAR, Ward 2, Gandhinagar(KKD), Kakinada (Urban), East Godavari- 533004, Andhra Pradesh</span>
        </address>
      </div>

      {sections.map((section) => <FooterLinks key={section.heading} {...section} />)}

      <div className="site-footer__contact">
        <h3>Contact us</h3>
        <address>
          <a href="mailto:info@zayron.in"><Mail size={17} aria-hidden="true" />info@zayron.in</a>
          <a href="tel:+919346083979"><Phone size={17} aria-hidden="true" />+91 9346083979</a>
          <div>
            <Clock3 size={17} aria-hidden="true" />
            <span>Monday – Saturday<br />9:00 AM – 6:00 PM IST</span>
          </div>
        </address>
      </div>
    </div>

    <div className="site-footer__inner site-footer__base">
      <p>© {new Date().getFullYear()} Zayron Infotech Pvt. Ltd. All rights reserved.</p>
      <button type="button" onClick={backToTop}>
        Back to top <ArrowUp size={15} aria-hidden="true" />
      </button>
    </div>
  </footer>
);
