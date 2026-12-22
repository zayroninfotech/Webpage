import "./clients-section.css";

const clients = [
  { name: "IIIT Guwahati", logo: "/Client/iiit-guwahati.png" },
  { name: "ProvenTech", logo: "/Client/proventech.svg", tagline: "an NTT DATA Company" },
  { name: "Dr. Reddy's Laboratories", logo: "/Client/Dr.Reddy's.png" },
  { name: "Aurigene Oncology", logo: "/Client/aurigene-oncology.png", dark: true },
  { name: "BM Rehab", logo: "/Client/bm-rehab.png" },
  { name: "Novoraa Global Enterprises", logo: "/Client/novoraa.png" },
  { name: "PixelMind Solutions", logo: "/Client/pixelmind.png" },
  { name: "Prakom Group of Companies", logo: "/Client/prakom.png" },
];

export const ClientsSection = () => (
  <section className="z-clients" aria-labelledby="clients-heading">
    <div className="z-clients__shell">
      <div className="z-clients__heading">
        <div><p className="z-clients__eyebrow"><span /> OUR CLIENTS</p><h2 id="clients-heading">Good company.<br /><em>Lasting relationships.</em></h2></div>
        <div className="z-clients__intro"><p>Working with organizations across technology, healthcare, pharma and manufacturing.</p><span>Different industries. A shared commitment to better work.</span></div>
      </div>
      <div className="z-clients__marquee"><div className="z-clients__track">
      {[0, 1].map(copy => <div className="z-clients__group" key={copy} aria-hidden={copy === 1}>
        {clients.map((client) => (
          <article key={client.name} className={"z-client" + (client.dark ? " z-client--dark" : "")}>
            <div className="z-client__art">
              <img src={client.logo} alt={client.name} loading="lazy" />
              {client.tagline && <a href="https://proventech.in/index?temp=index" target="_blank" rel="noopener noreferrer" tabIndex={copy === 1 ? -1 : undefined}>{client.tagline}</a>}
            </div>
            <p>{client.name}</p>
          </article>
        ))}
      </div>)}
      </div></div>
      <div className="z-clients__note"><span>BUILT ON TRUST</span><p>Thoughtful technology. Dependable delivery.</p></div>
    </div>
  </section>
);
