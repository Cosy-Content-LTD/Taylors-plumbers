import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { site, services, promises, accreditations, testimonials, stats, areas, headlineStat } from "../data/site";
import "./Home.css";

const serviceColors = ["brick", "mustard", "ink", "brick", "mustard"];

export default function Home() {
  return (
    <>
      {/* HERO — poster with geometric shapes */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            {/* Semi-circle top-right */}
            <path d="M 1200 0 L 1200 480 A 240 240 0 0 1 720 480 L 720 0 Z" fill="var(--brick-500)" />
            {/* Mustard quarter circle bottom-left */}
            <circle cx="80" cy="780" r="320" fill="var(--mustard-400)" />
            {/* Ink ring */}
            <circle cx="1080" cy="640" r="140" fill="none" stroke="var(--ink-900)" strokeWidth="6" />
            {/* Star */}
            <g transform="translate(620 90) rotate(15)">
              <polygon points="0,-32 9,-9 32,-9 13,5 20,28 0,15 -20,28 -13,5 -32,-9 -9,-9" fill="var(--ink-900)" />
            </g>
          </svg>
        </div>

        <div className="container hero__inner">
          <div className="hero__content">
            <span className="chip chip--mustard"><span className="dot" />Camden Town · Est. 1985</span>
            <h1 className="hero__title">
              Camden's <span className="hero__title-em">number one</span><br />
              plumbing &amp; heating team.
            </h1>
            <p className="hero__lede">
              {site.hero} Worcester Bosch accredited, Gas Safe registered, NICEIC certified.
            </p>
            <div className="hero__cta">
              <a href={site.phoneOfficeHref} className="btn btn--ink">
                <Icon name="phone" size={14} /> {site.phoneOffice}
              </a>
              <Link to="/contact" className="btn btn--outline">Free quote <Icon name="arrowR" size={14} /></Link>
            </div>
          </div>

          <div className="hero__badge">
            <div className="hero__badge-card">
              <span className="hero__badge-eyebrow">UP TO</span>
              <strong className="hero__badge-num">{headlineStat.number}</strong>
              <span className="hero__badge-unit">{headlineStat.unit}</span>
              <span className="hero__badge-label">{headlineStat.label}</span>
              <span className="hero__badge-star">★</span>
            </div>
            <span className="hero__badge-note mono">// On selected models — accredited installer</span>
          </div>
        </div>
      </section>

      {/* PROMISES — 4 big numbered cells */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/01 Why us</span>
              <h2>Four things that haven't changed since 1985.</h2>
            </div>
            <p>The trade has changed a lot in 40 years. Our standards haven't. The same family. The same workshop on Georgianna Street. The same way of working.</p>
          </div>

          <div className="promises">
            {promises.map((p) => (
              <article className="promise" key={p.num}>
                <span className="promise__num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES — bold poster blocks */}
      <section className="section section--paper-2">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/02 Services</span>
              <h2>Plumbing, heating &amp; gas. All under one roof.</h2>
            </div>
            <p>Whatever's gone wrong — or whatever you'd like upgraded — there's one team you call. Same engineers from the first phone call to the day the job's done.</p>
          </div>

          <div className="svc-grid">
            {services.map((s, i) => (
              <Link key={s.slug} to={`/services#${s.slug}`} className={`svc-block svc-block--${serviceColors[i]}`}>
                <header className="svc-block__head">
                  <span className="mono">/{s.code}</span>
                  <Icon name={s.slug.replace(/-/g, "")} size={36} strokeWidth={2.2} />
                </header>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="svc-block__more">
                  Learn more <Icon name="arrowR" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WORCESTER BOSCH banner */}
      <section className="section worcester-banner">
        <div className="container worcester-banner__inner">
          <div className="worcester-banner__left">
            <span className="eyebrow" style={{ color: "var(--paper)" }}>★ Worcester accredited</span>
            <h2 className="worcester-banner__h">
              Up to 12 years<br />
              <span className="worcester-banner__em">manufacturer warranty.</span>
            </h2>
            <p>Available on selected Worcester Bosch boilers, fitted by accredited installers. Free survey, fixed quote, peace of mind for over a decade.</p>
            <div className="worcester-banner__cta">
              <Link to="/worcester" className="btn btn--mustard">
                See Worcester boilers <Icon name="arrowR" size={14} />
              </Link>
              <a href={site.phoneOfficeHref} className="btn btn--paper">
                <Icon name="phone" size={14} /> Call us
              </a>
            </div>
          </div>
          <div className="worcester-banner__right">
            <div className="worcester-banner__circle">
              <span className="worcester-banner__years">12</span>
              <span className="worcester-banner__years-label">YEAR<br />WARRANTY</span>
              <span className="worcester-banner__star">★</span>
            </div>
          </div>
        </div>
      </section>

      {/* ACCREDITATIONS strip */}
      <section className="section accreds">
        <div className="container">
          <div className="accreds__head">
            <span className="eyebrow">/03 Accredited</span>
            <h2 className="accreds__h">Registered. Qualified. Insured.</h2>
          </div>
          <div className="accreds__row">
            {accreditations.map((a) => (
              <div className="accred-card" key={a.name}>
                <img src={a.logo} alt={a.name} />
                <span className="mono">{a.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — speech bubble style */}
      <section className="section section--brick">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/04 Reviews</span>
              <h2>What Camden &amp; north London say.</h2>
            </div>
            <p>40 years of repeat customers, kids of customers, neighbours of customers. A few recent words from real ones.</p>
          </div>

          <div className="grid grid--2 reviews">
            {testimonials.map((t) => (
              <article className="review" key={t.name}>
                <div className="review__stars">
                  {[...Array(t.rating)].map((_, i) => (
                    <Icon key={i} name="star" size={18} color="var(--mustard-400)" />
                  ))}
                </div>
                <p className="review__text">"{t.text}"</p>
                <footer className="review__by">
                  <strong>{t.name}</strong>
                  <span>{t.area} · {t.year}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS — poster grid of pills */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">/05 Coverage</span>
              <h2>From Camden to the West End.</h2>
            </div>
            <p>We cover the whole of north and central London. If you're nearby and not on the list, ring us — we probably still cover it.</p>
          </div>
          <div className="area-pills">
            {areas.map((a) => (
              <span className="area-pill" key={a}>{a}</span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS — mustard band */}
      <section className="stats-band">
        <div className="container">
          <div className="stats-band__grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
