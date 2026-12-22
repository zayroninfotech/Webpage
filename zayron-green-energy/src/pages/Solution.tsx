import { Link } from "react-router-dom";
import { solutions } from "@/data/site";
import { ArrowUpRight, Check } from "lucide-react";
import { Mast, Tour } from "@/components/ui/Media";
import { CapabilityStrip } from "@/components/home/CapabilityStrip";
const checks = [
  [
    "Usable land and seasonal shading",
    "Panel orientation and access for maintenance",
    "Connection options near the site",
  ],
  [
    "Wind speed at turbine height",
    "Separation from homes and sensitive habitats",
    "Transport routes for towers and blades",
  ],
  [
    "Hourly solar and wind profiles",
    "Periods when generation overlaps",
    "Shared transmission capacity",
  ],
  [
    "Peak demand and discharge duration",
    "Available space and emergency access",
    "Charging cycles and usable energy",
  ],
];
const questions = [
  "Where can panels capture the most light?",
  "What makes a good wind site?",
  "When do solar and wind work together?",
  "When might a battery help?",
];
export function Solution({ sol }: { sol: string[] }) {
  const [id, name, desc, more] = sol;
  const i = solutions.findIndex(([key]) => key === id);
  return (
    <>
      <Mast tag="Our solutions" image={id} title={name} detail={desc}>
        <Link
          className="btn"
          to={"/contact?type=Project&project=" + encodeURIComponent(name)}
        >
          Discuss a project <ArrowUpRight />
        </Link>
      </Mast>
      <section className="wrap section duo">
        <div>
          <span className="kicker">Planning a project</span>
          <h2>{questions[i]}</h2>
          <p>{more}</p>
        </div>
        <div className="checklist">
          <h3>What we assess</h3>
          {checks[i].map((t) => (
            <p key={t}>
              <Check />
              {t}
            </p>
          ))}
        </div>
      </section>
      {["hybrid", "storage"].includes(id) && (
        <div className="tint">
          <Tour />
        </div>
      )}
      <CapabilityStrip />
    </>
  );
}
