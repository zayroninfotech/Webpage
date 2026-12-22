import { ArrowUpRight, Handshake, LandPlot, Landmark } from "lucide-react";
import { Link } from "react-router-dom";
import { Mast } from "@/components/ui/Media";
import { Form } from "@/components/ui/Form";
import { useState } from "react";
const groups = [
  [
    "Investor",
    Landmark,
    "Investors & lenders",
    "For investors and financial institutions reviewing early-stage renewable projects.",
  ],
  [
    "Landowner",
    LandPlot,
    "Landowners",
    "Share the approximate location, size and current use of a potential site.",
  ],
  [
    "Partnership",
    Handshake,
    "Industry & delivery partners",
    "For industrial buyers, EPC contractors, equipment suppliers and strategic partners.",
  ],
] as const;
export function Partners({ home = false }: { home?: boolean }) {
  const [active, set] = useState(2);
  if (home)
    return (
      <section className="partners ink">
        <div className="wrap section duo">
          <div>
            <span className="kicker">Investors & partners</span>
            <h2>Build a project with us.</h2>
            <p>
              Tell us about your land, investment interests, technical
              capabilities or power needs.
            </p>
            <Link className="btn white" to="/partners">
              Partner With Us <ArrowUpRight />
            </Link>
          </div>
          <div>
            {groups.map(([type, Icon, t]) => (
              <Link
                className="partner-row"
                key={type}
                to={"/contact?type=" + type}
              >
                <Icon />
                {t}
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  return (
    <>
      <Mast
        title="Investors & partners"
        image="hybrid"
        tag="Work together"
        detail="Select the kind of partnership you have in mind to start a conversation with the right team."
      />
      <section className="wrap section duo partner-form">
        <div>
          <span className="kicker">Get involved</span>
          <h2>How can we work together?</h2>
          {groups.map(([type, Icon, title, copy], i) => (
            <button
              key={type}
              aria-pressed={i === active}
              onClick={() => set(i)}
            >
              <Icon />
              <span>
                <strong>{title}</strong>
                {copy}
              </span>
            </button>
          ))}
        </div>
        <Form initial={groups[active][0]} key={active} fixed />
      </section>
    </>
  );
}
