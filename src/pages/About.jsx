import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { site, milestones, accreditations, promises, areas } from "../data/site";
import "./About.css";

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="ph">
        <div className="container ph__inner">
          <span className="chip chip--brick">★ /04 About</span>
          <h1 className="ph__title">
            Forty years on<br />
            <span className="ph__title-em">Georgianna Street.</span>
          </h1>
          <p>
            Taylor's started fixing pipes in Camden Town in {site.founded}. The
            workshop is still on the same street, the family is still answering
            the phone, and the standards haven't changed a bit.
          </p>
        </div>
      </section>

      {/* Big poster opening */}
      <section className="section">
        <div className="container about-open">
          <aside className="about-open__side">
            <span className="eyebrow">Mission</span>
            <h3 className="about-open__pull">"To be cost-effective and reliable engineers. Professional, prompt, courteous."</h3>
            <span className="about-open__sig">— Taylor's Plumbers, Est. 1985</span>
          </aside>
          <div className="about-open__body">
            <p className="about-open__lede">
              Taylor's is a local family-run business in the heart of Camden Town,
              providing plumbing, heating and gas services across north and central
              London. Forty years in, we're still the area's number one choice for
              plumbing and gas related work — and most of our jobs still come from
              recommendations.
            </p>
            <p>
              We do work to the highest standard, tidily, and with minimal
              disruption — and we treat every property as if it were our own. From
              a single dripping tap to a full Worcester boiler install, the same
              standards apply.
            </p>
            <p>
              We're chartered members of the IPHE, Gas Safe registered, NICEIC
              certified, and accredited Worcester Bosch installers. That last
              accreditation matters because it means we can offer you up to a
              12-year manufacturer warranty on selected Worcester boilers — only
              available through accredited installers.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section--paper-2">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/01 History</span>
              <h2>Forty years, five moments.</h2>
            </div>
            <p>The history of Taylor's in five chapters. The bits in between are mostly plumbing — which is, of course, the point.</p>
          </div>

          <ol className="timeline">
            {milestones.map((m) => (
              <li key={m.year} className="ms">
                <span className="ms__year">{m.year}</span>
                <div className="ms__body">
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/02 Standards</span>
              <h2>Four habits we won't compromise on.</h2>
            </div>
            <p>The basics. Done properly. Repeated every day for 40 years.</p>
          </div>
          <div className="vals">
            {promises.map((p) => (
              <article className="val" key={p.num}>
                <span className="val__num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="section section--brick">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: "var(--mustard-400)" }}>/03 Credentials</span>
              <h2>Vetted. Registered. Insured.</h2>
            </div>
            <p>It's not enough to do the job well — you need to prove it. Every one of these has independently checked we know what we're doing.</p>
          </div>
          <div className="accred-strip">
            {accreditations.map((a) => (
              <div className="accred-strip__item" key={a.name}>
                <img src={a.logo} alt={a.name} />
                <div>
                  <strong>{a.name}</strong>
                  <span>{a.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="section" id="areas">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/04 Coverage</span>
              <h2>Across north &amp; central London.</h2>
            </div>
            <p>The neighbourhoods we work in every week. Not on the list but nearby? Ring us — we very probably still cover it.</p>
          </div>
          <div className="area-grid">
            {areas.map((a, i) => (
              <div className="area-tile" key={a}>
                <span className="mono">/{String(i + 1).padStart(2, "0")}</span>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--ink about-cta">
        <div className="container about-cta__inner">
          <div>
            <span className="eyebrow" style={{ color: "var(--mustard-400)" }}>★ Get in touch</span>
            <h2>Got a job? Let's talk.</h2>
            <p>40 years on, still picking up the phone ourselves. {site.phoneOffice} for the office.</p>
          </div>
          <div className="about-cta__btns">
            <a href={site.phoneOfficeHref} className="btn btn--mustard">
              <Icon name="phone" size={14} /> {site.phoneOffice}
            </a>
            <Link to="/contact" className="btn btn--paper">Send a message</Link>
          </div>
        </div>
      </section>
    </>
  );
}
