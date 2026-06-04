import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { site, services } from "../data/site";
import "./Services.css";

const blockColors = ["brick", "mustard", "ink", "paper", "brick"];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="ph">
        <div className="container ph__inner">
          <span className="chip chip--brick">★ /02 Services</span>
          <h1 className="ph__title">
            Everything a Camden home<br />
            <span className="ph__title-em">might ever need.</span>
          </h1>
          <p>
            One team for plumbing, heating, gas and Worcester boilers. Five core
            disciplines, all in-house, all properly accredited. Skim the index
            below and jump to the spec.
          </p>
          <div className="ph__cta">
            <a href={site.phoneOfficeHref} className="btn btn--ink">
              <Icon name="phone" size={14} /> {site.phoneOffice}
            </a>
            <Link to="/contact" className="btn btn--outline">Free quote</Link>
          </div>
        </div>
      </section>

      {/* Index */}
      <section className="section--paper-2 svc-index-wrap">
        <div className="container">
          <span className="eyebrow">// Jump to</span>
          <ol className="svc-index">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`}>
                  <span className="mono">/{s.code}</span>
                  <span className="svc-index__name">{s.title}</span>
                  <Icon name="arrowDown" size={18} />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service blocks */}
      <section className="section">
        <div className="container">
          <div className="svc-rows">
            {services.map((s, i) => (
              <article id={s.slug} key={s.slug} className={`svc-row svc-row--${blockColors[i]}`}>
                <header className="svc-row__head">
                  <span className="svc-row__no">{s.code}</span>
                  <Icon name={s.slug.replace(/-/g, "")} size={48} strokeWidth={2.2} />
                </header>
                <div className="svc-row__body">
                  <h2>{s.title}</h2>
                  <p className="svc-row__lede">{s.long}</p>
                  <ul className="checks">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <div className="svc-row__cta">
                    <a href={site.phoneOfficeHref} className="btn btn--ink btn--sm">
                      <Icon name="phone" size={12} /> Call about {s.title.split(/[ /]/)[0]}
                    </a>
                    <Link to="/contact" className="larrow">Free quote <Icon name="arrowR" size={14} /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--ink svc-cta">
        <div className="container svc-cta__inner">
          <div>
            <span className="eyebrow" style={{ color: "var(--mustard-400)" }}>Talk to us</span>
            <h2>Not sure which service you need?</h2>
            <p>Most issues can be narrowed down on the phone. Give us a ring and we'll work it out together.</p>
          </div>
          <div className="svc-cta__btns">
            <a href={site.phoneOfficeHref} className="btn btn--mustard">
              <Icon name="phone" size={14} /> {site.phoneOffice}
            </a>
            <Link to="/contact" className="btn btn--paper">Message us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
