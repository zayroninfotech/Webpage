import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faSolarPanel,
  faDiagramProject,
  faSeedling,
  faHandshake,
  faNewspaper,
  faEnvelope,
  faWind,
  faLayerGroup,
  faBatteryThreeQuarters,
} from "@fortawesome/free-solid-svg-icons";
import { ArrowUpRight, ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Brand } from "./Brand";
import { solutions } from "@/data/site";
import "./navbar.css";

const links = [
  ["/about", "About Us", faBuilding],
  ["/solutions", "Solutions", faSolarPanel],
  ["/projects", "Projects", faDiagramProject],
  ["/sustainability", "Sustainability", faSeedling],
  ["/partners", "Investors & Partners", faHandshake],
  ["/news", "Insights", faNewspaper],
  ["/contact", "Contact", faEnvelope],
] as const;
const icons = [
  faSolarPanel,
  faWind,
  faLayerGroup,
  faBatteryThreeQuarters,
];
function SolutionLinks({ path }: { path: string }) {
  return (
    <div id="energy-list" className="energy-list">
      <Link className="energy-feature" to="/solutions">
        <img src="/solar800.webp" alt="" />
        <span>Our solutions</span>
        <strong>
          View all solutions <ArrowRight />
        </strong>
      </Link>
      <div className="energy-options">
        {solutions.map(([id, title], i) => {
          const to = "/solutions/" + id;
          return (
            <Link
              key={id}
              to={to}
              aria-current={path === to ? "page" : undefined}
            >
              <span>
                <FontAwesomeIcon icon={icons[i]} aria-hidden="true" />
              </span>
              {title}
              <ArrowUpRight />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
export function Navbar({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>();
  function close() {
    window.clearTimeout(timer.current);
    setExpanded(false);
    setOpen(false);
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    const size = matchMedia("(max-width: 1099px)");
    document.addEventListener("pointerdown", outside);
    size.addEventListener("change", close);
    return () => {
      window.clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      size.removeEventListener("change", close);
    };
  }, []);
  return (
    <header
      ref={header}
      className="energy-header"
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        window.clearTimeout(timer.current);
        if (expanded) {
          setExpanded(false);
          trigger.current?.focus();
        } else if (open) {
          close();
          mobile.current?.focus();
        }
      }}
    >
      <div className="energy-bar wrap">
        <Brand />
        <button
          ref={mobile}
          className="energy-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => {
            setOpen(!open);
            setExpanded(false);
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-nav"
          className={open ? "is-open" : ""}
          aria-label="Main navigation"
        >
          {links.map(([url, name, icon]) => {
            const group = url === "/solutions";
            const active =
              path === url || (group && path.startsWith("/solutions/"));
            return (
              <div
                key={url}
                className={"energy-item" + (active ? " selected" : "")}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse" || open || !group) return;
                  window.clearTimeout(timer.current);
                  timer.current = window.setTimeout(
                    () => setExpanded(true),
                    170,
                  );
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== "mouse" || open || !group) return;
                  const groupElement = e.currentTarget;
                  window.clearTimeout(timer.current);
                  timer.current = window.setTimeout(() => {
                    if (
                      !groupElement.querySelector(".energy-list :focus-visible")
                    )
                      setExpanded(false);
                  }, 220);
                }}
                onBlur={(e) => {
                  if (
                    group &&
                    e.relatedTarget &&
                    !e.currentTarget.contains(e.relatedTarget)
                  ) {
                    window.clearTimeout(timer.current);
                    setExpanded(false);
                  }
                }}
              >
                <Link to={url} aria-current={path === url ? "page" : undefined}>
                  <FontAwesomeIcon
                    className="nav-symbol"
                    icon={icon}
                    aria-hidden="true"
                  />
                  {name}
                </Link>
                {group && (
                  <>
                    <button
                      className="energy-toggle"
                      ref={trigger}
                      aria-label="Show solutions"
                      aria-expanded={expanded}
                      aria-controls={expanded ? "energy-list" : undefined}
                      onClick={() => {
                        window.clearTimeout(timer.current);
                        setExpanded(!expanded);
                      }}
                    >
                      <ChevronDown />
                    </button>
                    {expanded && <SolutionLinks path={path} />}
                  </>
                )}
              </div>
            );
          })}
        </nav>
        <Link className="energy-cta" to="/partners">
          Partner With Us <ArrowUpRight />
        </Link>
      </div>
      {open && (
        <div className="energy-scrim" aria-hidden="true" onClick={close} />
      )}
    </header>
  );
}
