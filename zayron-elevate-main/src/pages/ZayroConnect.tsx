import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Users, CalendarCheck, CalendarDays, Wallet, ChartNoAxesCombined, BarChart3, LayoutDashboard, Cloud, UserRoundPlus, ClipboardCheck, Download, Check, Building2, Factory, BriefcaseBusiness, Rocket, ContactRound } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import heroImage from "@/assets/zayroconnect-card.webp";
import workspaceImage from "@/assets/zayroconnect-workspace.webp";
import insightsImage from "@/assets/zayroconnect-insights.webp";
import "./zayroconnect.css";

const modules = [
  { icon: Users, title: "Employee Management", text: "Maintain employee profiles, personal information, department details and employment records." },
  { icon: CalendarCheck, title: "Attendance & Time Tracking", text: "Monitor employee attendance, working hours and time records." },
  { icon: CalendarDays, title: "Leave Management", text: "Manage leave requests, approvals, leave balances and holiday calendars." },
  { icon: Wallet, title: "Payroll & Compensation", text: "Organize payroll information, salary structures and employee compensation." },
  { icon: ChartNoAxesCombined, title: "Performance & Appraisal", text: "Support employee performance reviews, appraisals and evaluation processes." },
  { icon: BarChart3, title: "Reports & Analytics", text: "Access workforce reports, attendance summaries and HR analytics." },
  { icon: LayoutDashboard, title: "Centralized HR Dashboard", text: "View important workforce information through one unified dashboard." },
  { icon: Cloud, title: "Cloud-Based Management", text: "Access HR information through a centralized digital workspace." },
];
const keyAreas = [
  { icon: Users, label: "01 / PEOPLE", title: "People & records", text: "Keep employee profiles, departments and employment details organized in one place." },
  { icon: CalendarCheck, label: "02 / TIME", title: "Time & leave", text: "Follow attendance, working hours, leave requests and approvals with clarity." },
  { icon: Wallet, label: "03 / OPERATIONS", title: "Pay & performance", text: "Bring payroll information and employee appraisal workflows into view." },
  { icon: BarChart3, label: "04 / INSIGHT", title: "Reports & insight", text: "Review workforce activity, attendance summaries and HR trends from one dashboard." },
];
const steps = [
  { icon: UserRoundPlus, title: "Employee Registration", text: "Create employee profiles and maintain workforce information." },
  { icon: CalendarCheck, title: "Attendance Tracking", text: "Record and monitor employee attendance and working hours." },
  { icon: ClipboardCheck, title: "HR Operations", text: "Manage leave requests, payroll information and employee records." },
  { icon: ChartNoAxesCombined, title: "Performance Monitoring", text: "Review employee performance and appraisal information." },
  { icon: Download, title: "Reports & Analytics", text: "Generate workforce reports and monitor HR operations." },
];
const benefits = ["Centralized employee information", "Simplified HR administration", "Improved attendance management", "Organized leave management", "Streamlined payroll operations", "Better workforce visibility", "Reduced manual HR processes", "Improved operational efficiency"];
const audiences = [
  { icon: BriefcaseBusiness, name: "IT Companies" }, { icon: Rocket, name: "Startups" },
  { icon: Factory, name: "Manufacturing Companies" }, { icon: Building2, name: "Small and Medium Enterprises" },
  { icon: ContactRound, name: "Corporate Organizations" }, { icon: ChartNoAxesCombined, name: "Growing Businesses" },
];

export default function ZayroConnect() {
  return <div className="zc-page"><Navbar /><main>
    <section className="zc-hero">
      <div className="zc-shell">
        <div className="zc-hero-grid"><div className="zc-hero-copy"><p className="zc-eyebrow">HUMAN RESOURCES / ZAYROCONNECT</p><h1>Zayro<span>Connect</span></h1><p className="zc-subtitle">Intelligent Human Resource Management System (HRMS)</p><h2>Manage Your Workforce.<br/><em>Simplify Your HR Operations.</em></h2><p className="zc-intro">ZayroConnect is a comprehensive Human Resource Management System designed to simplify employee management, automate HR operations and improve workforce productivity through a centralized digital platform.</p><div className="zc-actions"><a className="zc-button zc-button-primary" href="https://zayroconnect.tech/" target="_blank" rel="noopener noreferrer">Explore ZayroConnect <ArrowUpRight size={18}/></a><Link className="zc-button zc-button-secondary" to="/contact">Request a Demo <ArrowRight size={18}/></Link></div></div><div className="zc-hero-visual"><img src={heroImage} alt="ZayroConnect HR dashboard with employee directory, attendance, payroll and analytics"/><div className="zc-hero-stamp"><span>ONE WORKSPACE</span><strong>People · Time · Payroll</strong></div></div></div>
      </div>
    </section>
    <section className="zc-modules zc-section" id="modules"><div className="zc-shell"><div className="zc-section-head"><div><p className="zc-eyebrow">THE PLATFORM</p><h2>Everything HR needs,<br/><span>working together.</span></h2></div><p>One place for employee records, daily operations and the information that helps your team make better decisions.</p></div><div className="zc-module-grid">{modules.map((m,i)=><article className="zc-module" key={m.title}><div className="zc-module-top"><span className="zc-module-icon"><m.icon size={25} strokeWidth={1.8}/></span><span className="zc-index">{String(i+1).padStart(2,"0")}</span></div><h3>{m.title}</h3><p>{m.text}</p></article>)}</div></div></section>
    <section className="zc-key-areas zc-section" aria-labelledby="zc-key-areas-title"><div className="zc-shell"><div className="zc-areas-heading"><p className="zc-eyebrow">FOUR CONNECTED PRIORITIES</p><h2 id="zc-key-areas-title">Key Areas<span>.</span></h2><p>From employee records to workforce insight, focus on the parts of HR your team manages every day.</p></div><div className="zc-areas-grid">{keyAreas.map((area)=><article className="zc-area" key={area.title}><div className="zc-area-icon"><area.icon size={27} strokeWidth={1.8}/></div><span className="zc-area-label">{area.label}</span><h3>{area.title}</h3><p>{area.text}</p><span className="zc-area-rule" aria-hidden="true"/></article>)}</div></div></section>
    <section className="zc-story zc-section"><div className="zc-shell zc-story-grid"><div className="zc-story-image"><img src={workspaceImage} alt="Employee profiles, attendance calendar and HR analytics in a digital workspace" loading="lazy"/></div><div className="zc-story-copy"><p className="zc-eyebrow">CONNECTED HR WORKSPACE</p><h2>Keep your people and processes in view.</h2><p>From the first employee record to daily attendance and leave approvals, ZayroConnect gives HR teams a clear view of the work that matters.</p><ul><li><Check size={18}/> Employee information in one place</li><li><Check size={18}/> Attendance and leave easy to follow</li><li><Check size={18}/> Workforce data ready to review</li></ul></div></div></section>
    <section className="zc-process zc-section"><div className="zc-shell"><div className="zc-section-head"><div><p className="zc-eyebrow">HOW ZAYROCONNECT WORKS</p><h2>A simpler path through<br/><span>everyday HR.</span></h2></div><p>Five connected stages take your team from employee setup to informed decisions.</p></div><div className="zc-steps">{steps.map((s,i)=><article className="zc-step" key={s.title}><div className="zc-step-top"><span className="zc-step-icon"><s.icon size={27} strokeWidth={1.8}/></span><span className="zc-step-num">STEP {String(i+1).padStart(2,"0")}</span></div><h3>{s.title}</h3><p>{s.text}</p>{i < steps.length-1 && <span className="zc-step-arrow" aria-hidden="true"><ArrowRight size={18}/></span>}</article>)}</div></div></section>
    <section className="zc-insights zc-section"><div className="zc-shell zc-insights-grid"><div className="zc-insights-copy"><p className="zc-eyebrow">REPORTS & ANALYTICS</p><h2>From HR activity to useful insight.</h2><p>Bring payroll, attendance and workforce trends into view, so your team can spend less time gathering information and more time acting on it.</p><div className="zc-insight-pills"><span>Attendance summaries</span><span>Workforce reports</span><span>HR analytics</span></div></div><img src={insightsImage} alt="HR analytics dashboard with workforce charts and approval checklist" loading="lazy"/></div></section>
    <section className="zc-benefits zc-section"><div className="zc-shell zc-benefits-grid"><div><p className="zc-eyebrow">KEY BENEFITS</p><h2>Less administration.<br/><span>More visibility.</span></h2><p>Bring the moving parts of HR together in one centralized digital platform.</p></div><div className="zc-benefit-list">{benefits.map((b)=><div key={b}><Check size={18}/>{b}</div>)}</div></div></section>
    <section className="zc-ideal zc-section"><div className="zc-shell"><div className="zc-section-head"><div><p className="zc-eyebrow">IDEAL FOR</p><h2>Built for teams<br/><span>ready to grow.</span></h2></div><p>Practical workforce management for organizations of different sizes and sectors.</p></div><div className="zc-audience-grid">{audiences.map((a)=><div key={a.name}><a.icon size={25} strokeWidth={1.7}/><strong>{a.name}</strong></div>)}</div></div></section>
  </main><Footer/></div>;
}

