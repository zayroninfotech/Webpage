import { useEffect, useRef, useState, type ReactNode } from "react";
import { Box, Play, RotateCcw, RotateCw, X, Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Photo } from "./Photo";

export function Modal({
  label,
  close,
  children,
}: {
  label: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      modal.close();
      document.body.style.overflow = prev;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="media-dialog"
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog-top">
        <strong>{label}</strong>
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export function Film({
  mini = false,
  onOpen,
}: {
  mini?: boolean;
  onOpen?: () => void;
}) {
  const [shown, show] = useState(false);
  return (
    <>
      <button
        className={mini ? "film-link" : "btn film-btn"}
        onClick={() => {
          show(true);
          onOpen?.();
        }}
        aria-label="Watch our film"
      >
        {mini ? (
          <>
            <span className="film-preview">
              <video
                src="/zayron-teaser.mp4"
                poster="/zayron-poster.webp"
                muted
                autoPlay={
                  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                }
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
              <Play fill="currentColor" />
            </span>
            <span>
              Watch our film<small>01:00</small>
            </span>
          </>
        ) : (
          <>
            <Play size={16} fill="currentColor" />
            Watch our film
          </>
        )}
      </button>
      {shown && (
        <Modal
          label="Zayron Green Energy Private Limited"
          close={() => show(false)}
        >
          <video
            controls
            playsInline
            autoPlay
            poster="/zayron-poster.webp"
            src="/zayron.mp4"
            aria-label="How solar power and helical wind turbines can supply homes and businesses"
          >
            <track
              kind="captions"
              src="/zayron-en.vtt"
              srcLang="en"
              label="English"
            />
          </video>
          <p className="caption">
            Concept film. The scenes illustrate a possible hybrid energy system
            with optional battery storage.
          </p>
        </Modal>
      )}
    </>
  );
}
type Viewer = import("@/lib/scene").Viewer;
export function Model() {
  const [state, set] = useState<"still" | "busy" | "active" | "failed">(
    "still",
  );
  const stage = useRef<HTMLDivElement>(null);
  const model = useRef<Viewer>();
  useEffect(() => {
    if (state !== "busy" && state !== "active") return;
    if (model.current) return;
    let closed = false;
    import("@/lib/scene")
      .then(({ renderSite }) => {
        if (closed || !stage.current) return;
        model.current = renderSite(stage.current);
        set("active");
      })
      .catch(() => {
        if (!closed) set("failed");
      });
    return () => {
      closed = true;
    };
  }, [state]);
  useEffect(
    () => () => {
      model.current?.destroy();
      model.current = undefined;
    },
    [],
  );
  return (
    <div className="model-shell">
      <div
        ref={stage}
        className="model-stage"
        role="img"
        aria-label="Concept layout with solar panels, optional battery storage and helical vertical-axis wind turbines"
      >
        {state !== "active" && <img loading="lazy" src="/model.webp" alt="" />}
      </div>
      {state === "active" ? (
        <div className="orbit">
          <button
            aria-label="Rotate left"
            onClick={() => model.current?.move(-0.35, 0)}
          >
            <RotateCcw />
          </button>
          <button
            aria-label="Rotate right"
            onClick={() => model.current?.move(0.35, 0)}
          >
            <RotateCw />
          </button>
          <button
            aria-label="Zoom in"
            onClick={() => model.current?.move(0, -3)}
          >
            <Plus />
          </button>
          <button
            aria-label="Zoom out"
            onClick={() => model.current?.move(0, 3)}
          >
            <Minus />
          </button>
        </div>
      ) : state === "failed" ? (
        <div className="orbit">3D unavailable. Use the film instead.</div>
      ) : (
        <button
          className="orbit"
          disabled={state === "busy"}
          onClick={() => set("busy")}
        >
          <Box />
          {state === "busy" ? "Loading model…" : "Explore in 3D"}
        </button>
      )}
    </div>
  );
}
export function Tour() {
  return (
    <section className="wrap section duo tour">
      <Model />
      <div>
        <span className="kicker">Interactive model</span>
        <h2>Solar panels and helical wind turbines.</h2>
        <p>
          Watch the curved blades turn around a vertical shaft. On this
          illustrative site, wind and solar power share a grid connection. The
          battery units show how optional storage could fit into the layout.
        </p>
        <p>
          Rotate the model or watch the one-minute film to follow the
          electricity from generation to use.
        </p>
        <Film />
      </div>
    </section>
  );
}
export function Mast({
  title,
  tag,
  detail,
  image,
  children,
}: {
  title: string;
  tag: string;
  detail: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className={"mast picture-" + image}>
      <Photo id={image} hero />
      <div className="wrap">
        <span className="kicker">{tag}</span>
        <h1>{title}</h1>
        <p>{detail}</p>
        {children}
      </div>
    </section>
  );
}
export function EndLink({
  title = "Have a site in mind?",
  to = "/contact",
  label = "Contact us",
}: {
  title?: string;
  to?: string;
  label?: string;
}) {
  return (
    <div className="closing">
      <div className="wrap">
        <h2>{title}</h2>
        <Link to={to} className="btn white">
          {label} <span aria-hidden>↗</span>
        </Link>
      </div>
    </div>
  );
}
