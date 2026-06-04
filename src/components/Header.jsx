import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";
import { site } from "../data/site";
import "./Header.css";

const links = [
  { to: "/",          label: "Home" },
  { to: "/worcester", label: "Worcester" },
  { to: "/services",  label: "Services" },
  { to: "/gallery",   label: "Gallery" },
  { to: "/about",     label: "About" },
  { to: "/contact",   label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Top banner — poster-style "EST. 1985" stripe */}
      <div className="topstripe">
        <div className="container topstripe__row">
          <div className="topstripe__marquee" aria-hidden="true">
            <span className="topstripe__group">
              {["★ EST. 1985", "CAMDEN TOWN", "GAS SAFE REGISTERED", "WORCESTER BOSCH ACCREDITED", "12 YEAR WARRANTY", "★ EST. 1985", "CAMDEN TOWN", "NICEIC · IPHE"].map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </span>
            <span className="topstripe__group">
              {["★ EST. 1985", "CAMDEN TOWN", "GAS SAFE REGISTERED", "WORCESTER BOSCH ACCREDITED", "12 YEAR WARRANTY", "★ EST. 1985", "CAMDEN TOWN", "NICEIC · IPHE"].map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </span>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label={site.name}>
            <img src={site.logo} alt={site.name} className="brand__img" />
          </Link>

          <nav className="nav" aria-label="Primary">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"} className="nav__link">
                <span>{l.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="header__cta">
            <a href={site.phoneOfficeHref} className="phone-stack">
              <span className="phone-stack__label">CALL US</span>
              <span className="phone-stack__num">{site.phoneOffice}</span>
            </a>
            <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
              <Icon name={open ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav>
          {links.map((l, i) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className="drawer__link" onClick={() => setOpen(false)}>
              <span className="drawer__no">/{String(i + 1).padStart(2, "0")}</span>
              <span className="drawer__label">{l.label}</span>
              <Icon name="arrow" size={20} />
            </NavLink>
          ))}
        </nav>
        <div className="drawer__cta">
          <a href={site.phoneOfficeHref} className="btn btn--brick" style={{ width: "100%" }}>
            <Icon name="phone" size={14} /> {site.phoneOffice}
          </a>
        </div>
      </div>
      {open && <div className="drawer__backdrop" onClick={() => setOpen(false)} />}
    </>
  );
}
