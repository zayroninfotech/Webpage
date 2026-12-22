import { Link } from "react-router-dom";
import { Photo } from "@/components/ui/Photo";
import { ArrowUpRight, Compass, Handshake, MapPin, Network } from "lucide-react";

export function Intro() {
  return (
    <section className="wrap section intro intro-redesign">
      <div className="intro-copy">
        <span className="kicker">About Zayron</span>
        <h2>Clean power starts with the right site.</h2>
        <p>Zayron Green Energy Private Limited is an emerging renewable energy developer in Andhra Pradesh. We bring landowners, engineers and power buyers together to evaluate the potential for solar, wind and integrated clean energy infrastructure.</p>
        <div className="intro-priorities">
          <div><Compass/><span><strong>Site-led planning</strong><small>Land, resources and feasibility</small></span></div>
          <div><Network/><span><strong>Integrated energy</strong><small>Generation, controls and grid access</small></span></div>
          <div><Handshake/><span><strong>Collaborative development</strong><small>Landowners and industry partners</small></span></div>
        </div>
        <div className="actions">
          <Link className="btn" to="/about">Discover Zayron <ArrowUpRight/></Link>
          <Link className="text-link" to="/projects">Explore projects <ArrowUpRight/></Link>
        </div>
      </div>
      <figure className="intro-visual">
        <Photo id="field" alt="Illustration of engineers overlooking a solar farm"/>
        <figcaption><MapPin/><span><strong>Andhra Pradesh, India</strong><small>Our renewable energy development focus</small></span></figcaption>
      </figure>
    </section>
  );
}
