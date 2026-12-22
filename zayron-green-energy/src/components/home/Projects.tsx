import { Photo } from "@/components/ui/Photo";
import { Mast, Tour } from "@/components/ui/Media";
import type { Project } from "@/lib/types";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
export function Projects({
  items,
  home = false,
}: {
  items: Project[];
  home?: boolean;
}) {
  return (
    <>
      {!home && (
        <Mast
          image="field"
          title="Projects"
          tag="Project portfolio"
          detail="See where projects are being considered, what technology is proposed and which decisions are still ahead."
        />
      )}
      <section className="wrap section project-area">
        {home && (
          <div className="section-heading">
            <div>
              <span className="kicker">Development portfolio</span>
              <h2>Featured projects</h2>
            </div>
            <Link className="text-link" to="/projects">
              View all projects <ArrowUpRight />
            </Link>
          </div>
        )}
        {!items.length && <p>No projects are currently published.</p>}
        {items.slice(0, home ? 1 : items.length).map((x) => (
          <article className="duo project" key={x._id}>
            <figure>
              <Photo id={x.image} />
              <figcaption>Illustrative image</figcaption>
            </figure>
            <div>
              <span className="status">{x.stage}</span>
              {home ? <h3>{x.title}</h3> : <h2>{x.title}</h2>}
              <p className="location">
                <MapPin />
                {x.location}
              </p>
              <dl>
                <div>
                  <dt>Technology</dt>
                  <dd>{x.technology}</dd>
                </div>
                <div>
                  <dt>Capacity</dt>
                  <dd>{x.capacity}</dd>
                </div>
              </dl>
              <Link
                className="btn"
                to={
                  "/contact?type=Project&project=" + encodeURIComponent(x.title)
                }
              >
                Project enquiry <ArrowUpRight />
              </Link>
            </div>
          </article>
        ))}
      </section>
      {!home && (
        <div className="tint">
          <Tour />
        </div>
      )}
    </>
  );
}
