import { useState } from "react";
import Icon from "../components/Icon";
import { site, services, faqs } from "../data/site";
import "./Contact.css";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", postcode: "", service: services[0].title, message: "",
  });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <>
      <section className="ph">
        <div className="container ph__inner">
          <span className="chip chip--brick">★ /05 Contact</span>
          <h1 className="ph__title">
            Pick up the phone.<br />
            <span className="ph__title-em">We always do.</span>
          </h1>
          <p>
            Three numbers — the office and two mobiles. Or write to us; the form
            below lands in our inbox and we'll come back to you within a working day.
          </p>
        </div>
      </section>

      {/* Contact info as big poster cards */}
      <section className="section">
        <div className="container">
          <div className="ci-cards">
            <a href={site.phoneOfficeHref} className="ci-card ci-card--brick">
              <span className="ci-card__label">Office line</span>
              <strong className="ci-card__big">{site.phoneOffice}</strong>
              <span className="ci-card__sub">Mon–Sat office hours</span>
            </a>
            <a href={site.phoneMobile1Href} className="ci-card ci-card--mustard">
              <span className="ci-card__label">Mobile 1</span>
              <strong className="ci-card__big">{site.phoneMobile1}</strong>
              <span className="ci-card__sub">Engineer direct</span>
            </a>
            <a href={site.phoneMobile2Href} className="ci-card ci-card--ink">
              <span className="ci-card__label">Mobile 2</span>
              <strong className="ci-card__big">{site.phoneMobile2}</strong>
              <span className="ci-card__sub">Engineer direct</span>
            </a>
            <a href={site.emailHref} className="ci-card ci-card--paper">
              <span className="ci-card__label">Email</span>
              <strong className="ci-card__email">{site.email}</strong>
              <span className="ci-card__sub">Reply within a working day</span>
            </a>
          </div>
        </div>
      </section>

      {/* Form + workshop address */}
      <section className="section section--paper-2">
        <div className="container contact-split">
          <aside className="workshop">
            <div className="workshop__head">
              <span className="eyebrow">/01 Workshop</span>
              <h2>Visit us on Georgianna Street.</h2>
            </div>
            <p>
              Our workshop has been on the same Camden Town street since 1985.
              You're welcome to drop in — best to ring first to make sure someone's there.
            </p>
            <ul className="workshop__list">
              <li><Icon name="pin" size={18} color="var(--brick-500)" /><div><strong>Address</strong><span>{site.address}</span></div></li>
              <li><Icon name="phone" size={18} color="var(--brick-500)" /><div><strong>Office</strong><a href={site.phoneOfficeHref}>{site.phoneOffice}</a></div></li>
              <li><Icon name="mail" size={18} color="var(--brick-500)" /><div><strong>Email</strong><a href={site.emailHref}>{site.email}</a></div></li>
              <li><Icon name="clock" size={18} color="var(--brick-500)" /><div><strong>Hours</strong><span>Mon–Sat · By appointment</span></div></li>
            </ul>
            <div className="workshop__map" aria-hidden="true">
              <span className="workshop__pin"><Icon name="pin" size={24} color="var(--paper)" /></span>
              <span className="workshop__map-label">
                <span className="mono">CAMDEN TOWN · NW1 0EB</span>
                <strong>Workshop</strong>
              </span>
            </div>
          </aside>

          <div className="form-wrap">
            {sent ? (
              <div className="cform cform--success">
                <div className="cform__ok">
                  <Icon name="check" size={32} color="var(--ink-900)" />
                </div>
                <h2>Got it. Thanks.</h2>
                <p>We'll come back to you within a working day. For anything urgent, please call the office or one of the mobiles.</p>
                <button className="btn btn--outline" onClick={() => { setSent(false); setForm({ name: "", phone: "", email: "", postcode: "", service: services[0].title, message: "" }); }}>
                  Send another
                </button>
              </div>
            ) : (
              <form className="cform" onSubmit={(e) => { e.preventDefault(); setSent(true); }} noValidate>
                <header className="cform__head">
                  <span className="eyebrow">Send a message</span>
                  <h2>Tell us about the job.</h2>
                </header>
                <div className="form-row">
                  <label>
                    <span>Your name *</span>
                    <input required type="text" value={form.name} onChange={update("name")} placeholder="Jane Doe" />
                  </label>
                  <label>
                    <span>Phone *</span>
                    <input required type="tel" value={form.phone} onChange={update("phone")} placeholder="07…" />
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    <span>Email</span>
                    <input type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" />
                  </label>
                  <label>
                    <span>Postcode *</span>
                    <input required type="text" value={form.postcode} onChange={update("postcode")} placeholder="NW1" />
                  </label>
                </div>
                <label>
                  <span>Service</span>
                  <select value={form.service} onChange={update("service")}>
                    {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                    <option>Something else</option>
                  </select>
                </label>
                <label>
                  <span>Message</span>
                  <textarea rows={5} value={form.message} onChange={update("message")} placeholder="A few details about the job — what's happening, when did it start…" />
                </label>
                <button type="submit" className="btn btn--brick" style={{ width: "100%" }}>
                  Send message <Icon name="arrowR" size={14} />
                </button>
                <p className="form-tiny">For urgent jobs, please call the office or one of the mobiles.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/02 FAQ</span>
              <h2>Things customers ask us.</h2>
            </div>
            <p>Anything we haven't covered? Ring the office and ask. There's always a real person there.</p>
          </div>
          <div className="faqs">
            {faqs.map((f, i) => <Faq key={f.q} n={i + 1} {...f} />)}
          </div>
        </div>
      </section>
    </>
  );
}

function Faq({ q, a, n }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq ${open ? "is-open" : ""}`}>
      <button type="button" className="faq__head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="faq__no">{String(n).padStart(2, "0")}</span>
        <span className="faq__q">{q}</span>
        <span className="faq__ic"><Icon name={open ? "minus" : "plus"} size={16} /></span>
      </button>
      {open && <div className="faq__body"><p>{a}</p></div>}
    </div>
  );
}
