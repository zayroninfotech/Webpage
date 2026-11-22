import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Rocket, Settings2, ShieldCheck, BarChart3, ArrowRight } from "lucide-react";

import heroImg      from "@/assets/projects-hero-v3.png";
import imgDocX      from "@/assets/prod-zayrodocx.png";
import imgConnect   from "@/assets/prod-zayroconnect.png";
import imgDeck      from "@/assets/prod-zayrodeck.png";
import imgInvoice   from "@/assets/prod-zayro-invoice.png";
import imgPlay      from "@/assets/prod-zayroplay.png";
import imgLogX      from "@/assets/prod-zayrologx.png";
import imgAcademy   from "@/assets/prod-zayroacademy.png";

const heroStats = [
  { icon: Rocket,    label: "Innovate", sub: "Faster" },
  { icon: Settings2, label: "Build",    sub: "Smarter" },
  { icon: ShieldCheck, label: "Work",   sub: "Securely" },
  { icon: BarChart3, label: "Achieve",  sub: "More" },
];

const products = [
  {
    id: "01", image: imgDocX, status: "Live",
    category: "AI TOOLS PLATFORM",
    title: "ZayroDocX",
    url: "/projects/zayrodocx",
    description: "A browser based workspace with 39 PDF, image and AI tools. Merge, convert, edit and protect documents, extract text with OCR, and use AI to understand your files.",
    tags: ["PDF Tools", "39 Tools", "OCR & AI", "Images"],
    tagline: "Transform Documents\nInto Opportunities",
  },
  {
    id: "02", image: imgConnect, status: "Live",
    category: "HRMS SYSTEM",
    title: "ZayroConnect",
    url: "https://zayroconnect.tech/",
    description: "Advanced Human Resource Management System built to ISO standards. Handles the full HR lifecycle including employee management, payroll, attendance, compliance, and more.",
    tags: ["HRMS", "ISO Standards", "React", "Enterprise"],
    tagline: "People. Process.\nProgress.",
  },
  {
    id: "03", image: imgDeck, status: "Live",
    category: "FILE SHARING PLATFORM",
    title: "ZayroDeck",
    url: "https://zayrodesk.tech/",
    description: "Enterprise-grade secure file sharing platform designed for teams and organizations. Enables controlled document distribution, secure access management, and seamless collaboration.",
    tags: ["File Sharing", "Security", "Cloud Storage", "Collaboration"],
    tagline: "Secure Sharing\nFor Stronger Teams",
  },
  {
    id: "04", image: imgInvoice, status: "Live",
    category: "INVOICE MANAGEMENT",
    title: "ZayroInvoice",
    url: "https://zayroinvoice.com/",
    description: "Comprehensive invoice creation and management application for businesses. Streamlines billing workflows, tracks payment status, generates professional invoices, and provides financial reporting.",
    tags: ["Invoicing", "Finance", "Reporting", "Business"],
    tagline: "Billing Made Simple\nFor Growing Businesses",
  },
  {
    id: "05", image: imgPlay, status: "Live",
    category: "INTERNAL APPLICATION",
    title: "ZayroPlay",
    url: "https://zayroplay.com/games/",
    description: "An internally developed application built for operational use within Zayron Infotech. ZayroPlay is part of our growing product ecosystem, demonstrating our in-house software development capability.",
    tags: ["Internal App", "React", "TypeScript", "Enterprise"],
    tagline: "Play. Build. Innovate.",
  },
  {
    id: "06", image: imgLogX, fit: "contain", status: "On Going",
    category: "GMP EQUIPMENT LOGBOOK",
    title: "ZayroLogX",
    description: "Electronic GMP equipment logbook and compliance management system. Records equipment and analytical column usage, assigns instruments to people, enforces 21 CFR password policy, and keeps a full audit trail with reports ready for inspection.",
    tags: ["GMP", "21 CFR", "Audit Trail", "Pharma"],
    tagline: "Trace. Review.\nControl. Improve.",
  },
  {
    id: "07", image: imgAcademy, fit: "contain", status: "Live",
    category: "LEARNING PLATFORM",
    title: "ZayroAcademy",
    url: "https://zayroacademy.tech/",
    description: "A learning platform for building practical skills in coding, office tools and workplace communication. Short video lessons, clear notes and practice, with chapter exams and certificates anyone can verify.",
    tags: ["E-Learning", "Certification", "Courses", "Exams"],
    tagline: "Learn Properly.\nGet Certified.",
  },
];

const Projects = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Navbar />

      <main>

        {/* ── HERO ── */}
        <section className="relative bg-white overflow-hidden pt-24">
          <div className="grid lg:grid-cols-2 min-h-[560px] items-stretch">

            {/* LEFT — text */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col justify-center px-6 sm:px-10 lg:pl-12 xl:pl-16 lg:pr-6 py-14 lg:py-16"
            >
              {/* Heading */}
              <h1 className="font-serif font-bold text-[#111111] leading-[1.08] tracking-[-0.025em] mb-5 max-w-[690px]"
                style={{ fontSize: "clamp(2.45rem, 3.2vw, 3.75rem)" }}>
                Innovative Products<br />
                for a <span className="text-[#E63946]">Smarter Tomorrow</span>
              </h1>

              {/* Description */}
              <p className="text-slate-600 text-[0.95rem] lg:text-base leading-relaxed mb-7 max-w-[560px]">
                Internally built enterprise applications — from ZayroDocX with 39 document, image and AI tools
                to ZayroConnect HRMS, ZayroDeck, ZayroInvoice, ZayroPlay, ZayroLogX, and ZayroAcademy
                — designed to help businesses work smarter, faster, and grow stronger.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <a href="#product-portfolio" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E63946] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(230,57,70,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#cf2936] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E63946]">
                  Explore products <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-[#111111] transition-colors duration-200 hover:border-[#E63946] hover:text-[#E63946] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E63946]">
                  Talk to our team
                </Link>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-5 max-w-[600px] border-t border-slate-200 pt-6">
                {heroStats.map(({ icon: Icon, label, sub }, i) => (
                  <motion.div
                    key={label}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                    className="flex items-center gap-2 min-w-0"
                  >
                    <Icon className="w-5 h-5 shrink-0 text-[#E63946]" strokeWidth={1.8} />
                    <span className="text-[#111111] font-bold text-sm leading-tight">
                      {label}<br />
                      <span className="text-slate-500 font-normal text-xs">{sub}</span>
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Product imagery: each scene fills a 16:9 frame, no letterbox bands */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center px-6 sm:px-10 pb-12 lg:py-16 lg:pl-6 lg:pr-12 xl:pr-16"
            >
              <div className="relative isolate aspect-video w-full overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(17,17,17,0.35)]">
                <img
                  src={heroImg}
                  alt="Full desktop workspace with enterprise dashboard, secure files and team visuals"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── PRODUCT PORTFOLIO ── */}
        <section id="product-portfolio" className="py-16 lg:py-20 bg-white scroll-mt-24">
          <div className="container mx-auto px-4 lg:px-8">

            {/* Section header */}
            <div className="relative mb-12 text-center">
              {/* Cursive "Built for Real Impact" — top right */}
              <div className="absolute top-0 right-0 hidden lg:block">
                <span className="font-serif italic text-2xl text-[#111111] leading-tight block">
                  Built for
                </span>
                <span className="font-serif italic text-2xl text-[#111111] leading-tight block">
                  Real Impact
                </span>
                <div className="h-[2px] bg-[#E63946] rounded-full mt-1 w-16 ml-auto" />
              </div>

              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="w-6 h-px bg-[#E63946]" />
                <span className="text-[#E63946] text-[10px] font-bold tracking-[0.25em] uppercase">Our Product Portfolio</span>
                <span className="w-6 h-px bg-[#E63946]" />
              </div>
              <h2 className="font-serif text-4xl lg:text-[2.8rem] font-bold text-[#111111] mb-3">
                Our Products &amp; Platforms
              </h2>
              <p className="text-slate-500 text-base max-w-xl mx-auto">
                Powering businesses with innovative, secure, and scalable digital solutions.
              </p>
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  className="group bg-white border border-slate-200 hover:border-[#E63946]/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#E63946]/8 transition-all duration-400 flex flex-col"
                >
                  {/* Product image */}
                  <div className="relative bg-slate-50 overflow-hidden" style={{ height: "220px" }}>
                    {/* Number */}
                    <span className="absolute top-3 left-4 font-mono text-slate-300 text-xs z-10 font-bold">
                      {product.id}
                    </span>
                    {/* Status badge */}
                    <span className={`absolute top-3 right-4 flex items-center gap-1.5 text-[10px] font-bold bg-white rounded-full px-2.5 py-0.5 z-10 ${
                      product.status === "Live"
                        ? "text-green-500 border border-green-200"
                        : "text-orange-500 border border-orange-200"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                        product.status === "Live" ? "bg-green-500" : "bg-orange-500"
                      }`} />
                      {product.status}
                    </span>
                    {product.title === "ZayroDocX" ? (
                      <Link to="/projects/zayrodocx" aria-label="Explore ZayroDocX" className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E63946]">
                        <img src={product.image} alt={product.title} loading="lazy" className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700" />
                      </Link>
                    ) : (
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        className={`w-full h-full object-center group-hover:scale-[1.04] transition-transform duration-700 ${
                          "fit" in product && product.fit === "contain" ? "object-contain" : "object-cover"
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-5">
                    <p className="text-[#E63946] text-[10px] font-bold tracking-[0.2em] uppercase mb-1">
                      {product.category}
                    </p>
                    <h3 className="font-serif text-[#111111] text-xl font-bold mb-2 group-hover:text-[#E63946] transition-colors duration-300">
                      {product.title === "ZayroDocX" ? <Link to="/projects/zayrodocx" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63946]">{product.title}</Link> : product.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">
                      {product.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {product.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-[10px] font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer row: Learn More + tagline */}
                    <div className="flex items-end justify-between pt-3 border-t border-slate-100">
                      {product.url && product.title === "ZayroDocX" ? (
                        <Link to={product.url} className="flex items-center gap-1.5 text-[#E63946] font-bold text-sm hover:gap-3 transition-all duration-200">
                          Explore ZayroDocX <ArrowRight size={14} />
                        </Link>
                      ) : product.url ? (
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-[#E63946] font-bold text-sm hover:gap-3 transition-all duration-200"
                        >
                          Learn More <ArrowRight size={14} />
                        </a>
                      ) : (
                        <span className="flex items-center gap-1.5 text-slate-300 font-bold text-sm cursor-default">
                          Learn More <ArrowRight size={14} />
                        </span>
                      )}
                      <p className="text-[#111111] text-[11px] font-bold text-right leading-snug whitespace-pre-line">
                        {product.tagline}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Projects;



