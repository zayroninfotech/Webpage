import { HeroCarousel } from "@/components/home/HeroCarousel";
import { CapabilityStrip } from "@/components/home/CapabilityStrip";
import { EnergyNetwork } from "@/components/home/EnergyNetwork";
import { Intro } from "@/components/home/Intro";
import { Solutions } from "@/components/home/Solutions";
import { Approach, Why } from "@/components/home/Approach";
import { Projects } from "@/components/home/Projects";
import { Green } from "@/components/home/Green";
import { Partners } from "@/components/home/Partners";
import { News } from "@/components/home/News";
import { Contact } from "@/components/home/Contact";
import { Tour } from "@/components/ui/Media";
import type { Site } from "@/lib/types";
export default function Index({ site }: { site: Site }) {
  return (
    <>
      <HeroCarousel />
      <CapabilityStrip />
      <EnergyNetwork />
      <Intro />
      <Solutions home />
      <Tour />
      <Why />
      <Approach />
      <div className="tint">
        <Projects home items={site.projects} />
      </div>
      <Green home />
      <Partners home />
      <News home items={site.news} />
      <Contact c={site.company} initial="Contact" home />
    </>
  );
}
