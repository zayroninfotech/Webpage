import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Modal, Mast } from "@/components/ui/Media";
import type { Article } from "@/lib/types";
export function News({
  items,
  home = false,
}: {
  items: Article[];
  home?: boolean;
}) {
  const [article, open] = useState<Article>();
  const [category, select] = useState("");
  const rows = category ? items.filter((x) => x.category === category) : items;
  return (
    <>
      {!home && (
        <Mast
          tag="From Zayron"
          title="News & insights"
          image="wind"
          detail="Read about project planning, technology choices and the questions that come up in renewable energy development."
        />
      )}
      <section className="wrap section">
        {home ? (
          <div className="section-heading">
            <div>
              <span className="kicker">News & insights</span>
              <h2>Latest insights</h2>
            </div>
            <Link className="text-link" to="/news">
              All articles <ArrowUpRight />
            </Link>
          </div>
        ) : (
          <div className="filters">
            {["", ...new Set(items.map((x) => x.category))].map((c) => (
              <button
                key={c}
                aria-pressed={c === category}
                onClick={() => select(c)}
              >
                {c || "All articles"}
              </button>
            ))}
          </div>
        )}
        <div className="stories">
          {rows.slice(0, home ? 3 : rows.length).map((x) => (
            <button key={x._id} onClick={() => open(x)}>
              <div>
                <Photo id={x.image} />
              </div>
              <small>{x.category}</small>
              <h3>{x.title}</h3>
              <span className="text-link">
                Read article
                <ArrowUpRight />
              </span>
            </button>
          ))}
        </div>
        {!rows.length && <p>No articles to show.</p>}
        {article && (
          <Modal label={article.category} close={() => open(undefined)}>
            <article className="reading">
              <Photo id={article.image} />
              <h2>{article.title}</h2>
              <p>{article.body}</p>
            </article>
          </Modal>
        )}
      </section>
    </>
  );
}
