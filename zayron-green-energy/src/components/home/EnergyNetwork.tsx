import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  MapPinOff,
  Moon,
  Pause,
  Play,
  Sun,
  Wind,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Sky, WeatherTrails } from "./ValleySky";
import type { Landscape, Weather } from "@/lib/valley";
import "./energy-network.css";

const conditions = [
  {
    id: "sunny",
    label: "Sunny",
    icon: Sun,
    note: "Solar panels and helical wind turbines supply homes and businesses.",
  },
  {
    id: "windy",
    label: "Windy",
    icon: Wind,
    note: "As clouds shade the panels, stronger winds turn the turbines faster.",
  },
  {
    id: "evening",
    label: "Evening",
    icon: Moon,
    note: "After sunset, optional batteries can supply power alongside the turbines.",
  },
] as const;

const links = [
  ["solar", "Solar power", "/solutions/solar"],
  ["wind", "Wind power", "/solutions/wind"],
  ["hybrid", "Hybrid system", "/solutions/hybrid"],
  ["storage", "Optional storage", "/solutions/storage"],
  ["grid", "Grid supply", "/partners"],
];

export function EnergyNetwork() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const viewer = useRef<Landscape>();
  const [weather, setWeather] = useState<Weather>("sunny");
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [showLabels, setShowLabels] = useState<boolean>();
  const [compact, setCompact] = useState(
    () => matchMedia("(max-width: 700px)").matches,
  );
  const labels = showLabels ?? !compact;
  const playing = visible && !paused;

  useEffect(() => {
    const viewport = matchMedia("(max-width: 700px)");
    const onChange = () => setCompact(viewport.matches);
    viewport.addEventListener("change", onChange);
    // The router scrolls to the top on initial load. Resolve the scene link afterwards.
    const anchor = requestAnimationFrame(() => {
      if (location.hash === "#energy-in-motion")
        section.current?.scrollIntoView();
    });
    return () => {
      cancelAnimationFrame(anchor);
      viewport.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(section.current!);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setPaused(motion.matches);
    motion.addEventListener("change", onChange);
    return () => {
      motion.removeEventListener("change", onChange);
      observer.disconnect();
      viewer.current?.destroy();
      viewer.current = undefined;
    };
  }, []);

  useEffect(() => {
    if (!visible || viewer.current) return;
    let canceled = false;
    import("@/lib/valley")
      .then(({ createLandscape }) => {
        if (canceled || !canvas.current) return;
        viewer.current = createLandscape(canvas.current);
        setReady(true);
      })
      .catch(() => {
        // The illustrated backdrop and weather effects also work without WebGL.
        if (!canceled) setReady(false);
      });
    return () => {
      canceled = true;
    };
  }, [visible]);

  useEffect(() => {
    if (ready) viewer.current?.update(weather, playing);
  }, [ready, weather, playing]);

  return (
    <section
      id="energy-in-motion"
      aria-labelledby="valley-heading"
      className={"energy-network" + (playing ? "" : " is-paused")}
      ref={section}
      data-weather={weather}
    >
      <div className="wrap valley-header">
        <div>
          <span className="kicker">Energy in motion</span>
          <h2 id="valley-heading">How clean power travels.</h2>
          <p aria-live="polite">
            {conditions.find((c) => c.id === weather)?.note}
          </p>
        </div>
        <div className="valley-tools">
          <div
            className="valley-weather"
            role="group"
            aria-label="Change the weather and time of day"
          >
            {conditions.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === weather}
                onClick={() => setWeather(id)}
              >
                <Icon aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="valley-labels"
            aria-label={labels ? "Hide labels" : "Show labels"}
            title={labels ? "Hide labels" : "Show labels"}
            aria-controls="valley-links"
            aria-expanded={labels}
            onClick={() => setShowLabels(!labels)}
          >
            {labels ? (
              <MapPinOff aria-hidden="true" />
            ) : (
              <MapPin aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className="valley-pause"
            aria-label={
              paused ? "Play energy animation" : "Pause energy animation"
            }
            title={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused((v) => !v)}
          >
            {paused ? (
              <Play aria-hidden="true" />
            ) : (
              <Pause aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <div className="valley-panorama">
        <div className="valley-art">
          <Sky />
          <div
            className="valley-land"
            role="img"
            ref={canvas}
            aria-label="Solar arrays and helical vertical-axis wind turbines supply homes and businesses. This concept includes optional battery storage."
          >
            {!ready && (
              <img src={"/valley-" + weather + ".webp"} alt="" loading="lazy" />
            )}
          </div>
          <WeatherTrails />
          <nav
            id="valley-links"
            hidden={!labels}
            className="valley-pins"
            aria-label="Explore the energy system"
          >
            {links.map(([id, label, to]) => (
              <Link className={"valley-pin pin-" + id} to={to} key={id}>
                <span>
                  {label}
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
