import { Link } from "react-router-dom";
import { Photo } from "@/components/ui/Photo";
import { Mast, Tour } from "@/components/ui/Media";
import { solutions } from "@/data/site";
import { ArrowUpRight } from "lucide-react";
import { symbols } from "./CapabilityStrip";
export function Solutions({ home = false }: { home?: boolean }) {
  return (
    <>
      {!home && (
        <Mast
          title="Our solutions"
          tag="Energy infrastructure"
          detail="Explore solar and wind generation, how they can work together and when optional storage could help."
          image="solar"
        />
      )}
      <section className="tint">
        <div className="wrap section">
          <div className="section-heading">
            <div>
              <span className="kicker">Our expertise</span>
              <h2>Energy solutions</h2>
            </div>
            {home && (
              <Link className="text-link" to="/solutions">
                All solutions <ArrowUpRight />
              </Link>
            )}
          </div>
          <div className="segments">
            {solutions.map(([id, name, detail], i) => {
              const Icon = symbols[i];
              return (
                <Link
                  className={"segment picture-" + id}
                  to={"/solutions/" + id}
                  key={id}
                >
                  <Photo id={id} />
                  <div>
                    <Icon />
                    <h3>{name}</h3>
                    <p>{detail}</p>
                    <span>
                      Learn more <ArrowUpRight />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      {!home && <Tour />}
    </>
  );
}
