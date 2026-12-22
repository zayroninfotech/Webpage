import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Photo } from "@/components/ui/Photo";
import { Film } from "@/components/ui/Media";
import "./hero-carousel.css";

export function HeroCarousel() {
  return (
    <section className="cover" aria-label="Zayron Green Energy">
      <div className="cover-art picture-hybrid">
        <Photo id="hybrid" hero />
      </div>
      <div className="wrap cover-content">
        <div className="cover-copy">
          <span className="kicker">Zayron Green Energy</span>
          <h1>Powering Tomorrow. <em>Sustainably.</em></h1>
          <p>Building a cleaner, smarter and more sustainable future through solar, wind and integrated renewable energy solutions.</p>
          <div className="actions">
            <Link className="btn" to="/solutions">Explore Our Solutions <ArrowRight /></Link>
            <Link className="btn glass" to="/partners">Partner With Us <ArrowUpRight /></Link>
          </div>
        </div>
        <div className="cover-controls">
          <Film mini />
        </div>
      </div>
    </section>
  );
}
