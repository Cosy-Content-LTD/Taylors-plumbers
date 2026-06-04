import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { site } from "../data/site";
import "./Worcester.css";

const boilerTypes = [
  { type: "Combi", desc: "Compact, on-demand hot water and heating from a single unit. Ideal for flats and small to medium homes.", num: "01" },
  { type: "System", desc: "For larger homes with multiple bathrooms. Heats water in a separate cylinder.", num: "02" },
  { type: "Regular", desc: "Traditional 'heat-only' boiler with separate cold tank and hot water cylinder. Right for some older systems.", num: "03" },
];

const installSteps = [
  { num: "01", title: "Free survey",      text: "We come to your home, measure up, talk you through your options and answer any questions." },
  { num: "02", title: "Fixed quote",      text: "Detailed, line-by-line quote. The price you agree is the price you pay." },
  { num: "03", title: "Install day",      text: "Old boiler removed, new boiler fitted, system flushed, smart thermostat installed if you'd like." },
  { num: "04", title: "Warranty registered", text: "We register your Worcester boiler directly with the manufacturer for up to 12 years' warranty." },
];

export default function Worcester() {
  return (
    <>
      {/* Hero — huge 12 */}
      <section className="w-hero">
        <div className="container w-hero__inner">
          <div className="w-hero__num">
            <span className="w-hero__years">12</span>
            <div className="w-hero__num-bits">
              <span className="w-hero__years-em">YEAR</span>
              <span className="w-hero__years-em">WARRANTY*</span>
              <span className="w-hero__years-sub">*on selected Worcester Bosch models</span>
            </div>
          </div>
          <div className="w-hero__content">
            <span className="chip chip--mustard">★ Worcester Bosch accredited installer</span>
            <h1 className="w-hero__title">
              The plumber<br />
              your <span className="w-hero__title-em">grandchildren</span><br />
              will still thank you for.
            </h1>
            <p>
              Worcester Bosch only offer their longest warranties through accredited
              installers — like us. We supply, fit and register your boiler with
              the manufacturer directly, so your warranty is solid for up to a decade.
            </p>
            <div className="w-hero__cta">
              <a href={site.phoneOfficeHref} className="btn btn--ink">
                <Icon name="phone" size={14} /> Free survey
              </a>
              <Link to="/contact" className="btn btn--outline">Get a quote <Icon name="arrowR" size={14} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Boiler types */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/01 Which Worcester?</span>
              <h2>Three boiler types. One that suits your home.</h2>
            </div>
            <p>Worcester Bosch make boilers for every kind of home — from compact London flats to large family houses. We'll help you pick the right one on the free survey.</p>
          </div>

          <div className="grid grid--3 w-types">
            {boilerTypes.map((b) => (
              <article className="w-type" key={b.type}>
                <span className="w-type__no">{b.num}</span>
                <h3>{b.type} boiler</h3>
                <p>{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Install process */}
      <section className="section section--ink">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/02 Process</span>
              <h2>Four steps to a new boiler.</h2>
            </div>
            <p>The way every Worcester install goes — from your first phone call to the day we register your warranty.</p>
          </div>

          <ol className="w-steps">
            {installSteps.map((s) => (
              <li className="w-step" key={s.num}>
                <header className="w-step__head">
                  <span className="w-step__num">{s.num}</span>
                </header>
                <div className="w-step__body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Warranty detail */}
      <section className="section section--mustard">
        <div className="container w-warranty">
          <div>
            <span className="eyebrow">/03 The warranty</span>
            <h2>What the 12-year warranty actually covers.</h2>
            <p>Worcester's manufacturer warranty covers parts and labour for the duration — meaning that for up to 12 years from install, if something goes wrong with the boiler, you're covered.</p>
            <ul className="checks">
              <li>Parts &amp; labour included</li>
              <li>Direct registration with Worcester Bosch</li>
              <li>Up to 12 years on selected Greenstar models</li>
              <li>Annual service required to keep it valid</li>
              <li>Transferable to new owner if you move</li>
            </ul>
          </div>
          <aside className="w-warranty__badge">
            <span className="w-warranty__big">12</span>
            <span className="w-warranty__year">YEAR<br />WARRANTY*</span>
            <span className="w-warranty__star">★</span>
          </aside>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--brick">
        <div className="container w-cta">
          <div>
            <span className="eyebrow" style={{ color: "var(--mustard-300)" }}>Get started</span>
            <h2>Ready for a new Worcester?</h2>
            <p>Book your free, no-obligation home survey — we'll measure up and quote properly.</p>
          </div>
          <div className="w-cta__btns">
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
