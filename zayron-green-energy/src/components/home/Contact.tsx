import { Form } from "@/components/ui/Form";
import { company } from "@/data/site";
import type { Entry } from "@/lib/types";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
export function Contact({
  c,
  initial,
  home = false,
}: {
  c: Entry;
  initial: string;
  home?: boolean;
}) {
  const Heading = home ? "h2" : "h1";
  return (
    <section className="contact-section tint">
      <div className="wrap section duo">
        <div>
          <span className="kicker">Contact us</span>
          <Heading>Start a conversation.</Heading>
          <p>
            For project questions, site proposals or business enquiries, send a
            message to {company}.
          </p>
          <address>
            {c.address && (
              <p>
                <MapPin />
                {c.address}
              </p>
            )}
            {c.email && (
              <a href={"mailto:" + c.email}>
                <Mail />
                {c.email}
              </a>
            )}
            {c.phone && (
              <a href={"tel:" + c.phone}>
                <Phone />
                {c.phone}
              </a>
            )}
            {["linkedin", "facebook", "instagram"].map(
              (k) =>
                c[k] && (
                  <a key={k} href={c[k]}>
                    <ArrowUpRight />
                    {k === "linkedin"
                      ? "LinkedIn"
                      : k[0].toUpperCase() + k.slice(1)}
                  </a>
                ),
            )}
          </address>
          {c.address ? (
            <iframe
              loading="lazy"
              title="Office map"
              src={
                "https://www.google.com/maps?output=embed&q=" +
                encodeURIComponent(c.address)
              }
            />
          ) : (
            <Photo
              id="field"
              hero={!home}
              alt="Illustration of a site assessment at a solar farm"
            />
          )}
        </div>
        <Form initial={initial} />
      </div>
    </section>
  );
}
