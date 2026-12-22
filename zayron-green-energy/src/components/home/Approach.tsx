import { useState } from "react";
import {
  Plus,
  Minus,
  Search,
  Compass,
  ClipboardCheck,
  HardHat,
  Network,
} from "lucide-react";
const phases = [
  [
    Search,
    "Site selection",
    "Site identification",
    "Compare available sites with power demand and nearby transmission routes.",
    "Land assessment",
    "Review boundaries, drainage, access and current land use.",
  ],
  [
    Compass,
    "Feasibility",
    "Solar & wind resource assessment",
    "Study sunlight and wind patterns across the seasons.",
    "Technical feasibility",
    "Estimate potential generation and identify constraints on the grid connection.",
  ],
  [
    ClipboardCheck,
    "Design & approvals",
    "Project planning & design",
    "Lay out the equipment, internal roads and cable routes.",
    "Regulatory approvals",
    "Identify and seek the permissions required for the proposed site.",
  ],
  [
    HardHat,
    "Construction",
    "Engineering & procurement",
    "Prepare detailed drawings, select suppliers and plan deliveries.",
    "Construction & installation",
    "Prepare foundations and install generation equipment and electrical systems.",
  ],
  [
    Network,
    "Grid connection",
    "Grid connectivity",
    "Test the connection, protection equipment and metering with the grid operator.",
    "Commercial operation",
    "After commissioning and the necessary clearances, monitor output and schedule maintenance.",
  ],
] as const;
export function Approach() {
  const [active, set] = useState(0);
  return (
    <section className="wrap section duo process">
      <div>
        <span className="kicker">Project development</span>
        <h2>From site selection to the grid.</h2>
        <p>
          Each phase builds on the last. A project advances only when the site,
          design, permissions and financing support the next step.
        </p>
      </div>
      <div>
        {phases.map(([Icon, name, a, b, c, d], i) => (
          <div className="phase" key={name}>
            <button
              aria-expanded={i === active}
              onClick={() => set(i === active ? -1 : i)}
            >
              <Icon />
              {name}
              {i === active ? <Minus /> : <Plus />}
            </button>
            {i === active && (
              <ol start={i * 2 + 1}>
                <li>
                  <strong>{a}</strong>
                  <p>{b}</p>
                </li>
                <li>
                  <strong>{c}</strong>
                  <p>{d}</p>
                </li>
              </ol>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
export function Why() {
  return (
    <section className="ink">
      <div className="wrap section">
        <span className="kicker">Why Zayron</span>
        <h2>How we develop projects</h2>
        <div className="values">
          {[
            [
              "Site evidence",
              "We compare measured resources and grid access before recommending a technology.",
            ],
            [
              "Flexible design",
              "We evaluate solar, wind and optional storage together to match the hours when buyers need power.",
            ],
            [
              "Responsible development",
              "We consider existing land use and ask local stakeholders about access and seasonal conditions.",
            ],
            [
              "Long-term planning",
              "We plan for maintenance and equipment access from the first site layout.",
            ],
            [
              "Technical operations",
              "We include monitoring and performance checks in the proposed operating plan.",
            ],
            [
              "Strategic partnerships",
              "We bring landowners, buyers, finance and engineering teams into the conversation early.",
            ],
          ].map(([title, body], i) => (
            <div key={title}>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
