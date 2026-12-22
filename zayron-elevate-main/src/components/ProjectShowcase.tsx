import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./project-showcase.css";

export type ProjectPreview = {
  name: string;
  category: string;
  image: string | React.ReactElement;
  href: string;
  store?: string;
  contain?: boolean;
};

const slideTime = 4800;

export function ProjectShowcase({ projects }: { projects: ProjectPreview[] }) {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, { amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = projects.length;
  const current = projects[index];
  const running = inView && !reduceMotion && !focused && !hovered;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % count), slideTime);
    return () => window.clearTimeout(timer);
  }, [count, index, running]);

  const move = (direction: number) => {
    setIndex((previous) => (previous + direction + count) % count);
  };

  return (
    <div
      ref={container}
      className="project-showcase"
      data-running={running}
      role="region"
      aria-roledescription="carousel"
      aria-label="Products and pharma concepts"
      onFocus={(event) => {
        setFocused(event.target.matches(":focus-visible"));
      }}
      onBlur={() => setFocused(false)}
      onKeyDown={(event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        setFocused(true);
        move(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div
        className="project-showcase__stage"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onTouchStart={({ touches }) => {
          setHovered(true);
          touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchCancel={() => setHovered(false)}
        onTouchEnd={(event) => {
          setHovered(false);
          if (!touch.current) return;
          const dx = event.changedTouches[0].clientX - touch.current.x;
          const dy = event.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
            event.preventDefault();
            move(dx < 0 ? 1 : -1);
          } else if (Math.hypot(dx, dy) < 8 && event.cancelable && event.target instanceof HTMLButtonElement) {
            // Browsers can suppress the tap immediately following a swipe.
            event.preventDefault();
            event.target.click();
          }
        }}
      >
        <div className="project-showcase__orbit" aria-hidden="true"><i /></div>
        <div className="project-showcase__deck" aria-hidden="true">
          {/* Keep one screen behind each side preview ready for the next turn. */}
          {[-2, -1, 0, 1, 2].map((offset) => {
            const project = projects[(index + offset + count) % count];
            return (
              <div className="project-showcase__screen" key={project.href} data-offset={offset}>
                {typeof project.image === "string" ? <img src={project.image} alt="" draggable={false} className={project.contain ? "is-contained" : undefined} /> : project.image}
                <div className="project-showcase__caption">
                  <div>
                    <span>{project.store ?? project.category}</span>
                    <strong>{project.name}</strong>
                  </div>
                  <ArrowUpRight aria-hidden="true" />
                </div>
              </div>
            );
          })}
        </div>
        <Link className="project-showcase__link" to={current.href} aria-keyshortcuts="ArrowLeft ArrowRight"
          target={current.store ? "_blank" : undefined}
          rel={current.store ? "noopener noreferrer" : undefined}
          aria-label={current.store ? `Get ${current.name} on ${current.store} (opens in a new tab)` : `Explore ${current.name}, ${current.category}`} />
      </div>
      <span className="sr-only" aria-live={running ? "off" : "polite"} aria-atomic="true">
        {current.name}, {index + 1} of {count}
      </span>
    </div>
  );
}
