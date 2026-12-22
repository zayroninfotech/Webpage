import { Brand } from "./Brand";
import { Form } from "@/components/ui/Form";
import { company, pages, solutions } from "@/data/site";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { names } from "@/components/home/CapabilityStrip";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>
              Powering Tomorrow.
              <br /> Sustainably.
            </p>
          </div>
          <div>
            <h3>Company</h3>
            {Object.entries(pages)
              .slice(1, 8)
              .filter(([url]) => url !== "/solutions")
              .map(([url, [name]]) => (
                <Link key={url} to={url}>
                  {name}
                </Link>
              ))}
          </div>
          <div>
            <h3>Solutions</h3>
            {solutions.map(([id], i) => (
              <Link key={id} to={"/solutions/" + id}>
                {names[i]}
              </Link>
            ))}
          </div>
          <div>
            <h3>Stay informed</h3>
            <p>Subscribe for project updates and renewable energy insights.</p>
            <Form initial="Newsletter" />
          </div>
        </div>
        <div className="copyright">
          <small>
            © {new Date().getFullYear()} {company}
          </small>
          <button onClick={() => scrollTo(0, 0)}>
            Back to top <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
