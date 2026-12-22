import { ArrowUpRight, Droplets, Leaf, Users } from "lucide-react";
import { Mast, EndLink } from "@/components/ui/Media";
import { Link } from "react-router-dom";
import { Photo } from "@/components/ui/Photo";
export function Green({ home = false }: { home?: boolean }) {
  if (home)
    return (
      <section className="green-wide">
        <Photo id="green" />
        <div className="wrap">
          <span className="kicker">Sustainability</span>
          <h2>Land and water shape our plans.</h2>
          <p>
            How does rain move across a site? Which paths do people use? The
            answers can change where we place panels and roads.
          </p>
          <Link className="btn glass" to="/sustainability">
            Our approach <ArrowUpRight />
          </Link>
        </div>
      </section>
    );
  return (
    <>
      <Mast
        title="Sustainability"
        image="green"
        tag="Our commitments"
        detail="Renewable power can reduce emissions when it replaces fossil generation. We also look closely at the impact of building each project."
      />
      <section className="wrap section">
        <span className="kicker">Environmental responsibility</span>
        <h2>Before a layout is drawn</h2>
        <div className="values three">
          {(
            [
              [
                Droplets,
                "Protect water routes",
                "Seasonal streams and drainage channels can be hard to see in dry months. We ask how water moves during monsoon rains.",
              ],
              [
                Leaf,
                "Respect habitats",
                "We look at vegetation and sensitive areas when comparing potential equipment locations and transmission routes.",
              ],
              [
                Users,
                "Listen to local users",
                "We seek input on shared roads, farm access and existing livelihoods before proposing changes to a site.",
              ] as const,
            ] as const
          ).map(([Icon, t, p]) => (
            <div key={t}>
              <Icon />
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="tint">
        <section className="wrap section duo">
          <Photo
            id="solar"
            alt="Rows of solar panels following the slope of the land"
          />
          <div>
            <span className="kicker">Clean energy adoption</span>
            <h2>Matching supply with demand</h2>
            <p>
              We compare hourly industrial demand with expected generation. This
              helps us assess whether storage or a mix of wind and solar can
              reduce reliance on fossil power during busy hours.
            </p>
            <Link className="text-link" to="/solutions/hybrid">
              Explore hybrid systems <ArrowUpRight />
            </Link>
          </div>
        </section>
      </div>
      <EndLink
        title="Know a site we should consider?"
        label="Share local insights"
      />
    </>
  );
}
