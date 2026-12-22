import { Approach, Why } from "@/components/home/Approach";
import { Mast, EndLink, Film } from "@/components/ui/Media";
import { Photo } from "@/components/ui/Photo";
import { company } from "@/data/site";
export default function About() {
  return (
    <>
      <Mast
        image="field"
        title="About Zayron"
        tag="Who we are"
        detail={
          company +
          " is an emerging renewable energy developer based in Andhra Pradesh."
        }
      >
        <Film />
      </Mast>
      <section className="wrap section duo">
        <div>
          <span className="kicker">Our focus</span>
          <h2>Power that fits the place.</h2>
          <p>
            Every site raises different questions. A coastal site may have
            strong winds but limited road access. An industrial buyer may need
            electricity long after sunset.
          </p>
          <p>
            We bring these questions together in early assessments of solar,
            wind, hybrid generation and optional battery storage.
          </p>
        </div>
        <Photo id="wind" alt="White helical vertical-axis wind turbines in an open field" />
      </section>
      <Why />
      <Approach />
      <EndLink
        title="Work with our team"
        label="Partner with us"
        to="/partners"
      />
    </>
  );
}
