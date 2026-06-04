import { Link } from "react-router-dom";
import Icon from "./Icon";
import { site, services, accreditations, areas } from "../data/site";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      {/* Big poster CTA above the dark footer */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div className="cta-banner__hed">
            <span className="eyebrow">Get in touch</span>
            <h2>Need a plumber?<br /><span className="cta-banner__em">Pick up the phone.</span></h2>
          </div>
          <div className="cta-banner__col">
            <a href={site.phoneOfficeHref} className="cta-banner__big">{site.phoneOffice}</a>
            <span className="muted">Office line · Mon–Sat</span>
            <div className="cta-banner__sub">
              <a href={site.phoneMobile1Href}>{site.phoneMobile1}</a>
              <span className="dot">·</span>
              <a href={site.phoneMobile2Href}>{site.phoneMobile2}</a>
            </div>
          </div>
        </div>
      </section>

      <div className="footer__main">
        <div className="container footer__grid">
          <div className="footer__col footer__col--brand">
            <Link to="/" aria-label={site.name}>
              <img src={site.logo} alt={site.name} className="footer__logo" />
            </Link>
            <p className="footer__lede">
              A family-run plumbing and heating business in the heart of Camden Town
              — looking after homes across north and central London since {site.founded}.
            </p>
            <div className="footer__contact">
              <div><Icon name="phone" size={14} /><a href={site.phoneOfficeHref}>{site.phoneOffice}</a></div>
              <div><Icon name="mail" size={14} /><a href={site.emailHref}>{site.email}</a></div>
              <div><Icon name="pin" size={14} /><span>{site.address}</span></div>
            </div>
          </div>

          <div className="footer__col">
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link to={`/services#${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/worcester">Worcester Boilers</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Areas</h4>
            <ul className="footer__areas">
              {areas.slice(0, 10).map((a) => <li key={a}>{a}</li>)}
            </ul>
            <Link to="/about#areas" className="footer__more">See all areas →</Link>
          </div>
        </div>
      </div>

      <div className="footer__accreds">
        <div className="container footer__accreds-row">
          {accreditations.map((a) => (
            <div className="footer__accred" key={a.name}>
              <img src={a.logo} alt={a.name} />
            </div>
          ))}
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-row">
          <span>© {site.copyright} {site.longName} (Taylor's Plumbers). All rights reserved.</span>
          <span className="footer__bottom-meta">CAMDEN · LONDON · EST. {site.founded}</span>
        </div>
      </div>
    </footer>
  );
}
