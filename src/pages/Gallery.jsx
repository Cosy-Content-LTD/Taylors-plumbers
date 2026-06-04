import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { site, galleryItems } from "../data/site";
import "./Gallery.css";

const categories = ["All", ...new Set(galleryItems.map((g) => g.title.split(" ")[0]))];

const tagToService = {
  Worcester: "worcester",
  Family: "plumbing-bathrooms",
  Full: "central-heating",
  "Wet-room": "plumbing-bathrooms",
  Radiator: "central-heating",
  Townhouse: "plumbing-bathrooms",
  Landlord: "gas-safe",
};

const colorByIndex = (i) => ["brick", "mustard", "ink", "paper", "brick", "ink", "mustard", "brick"][i % 8];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? galleryItems : galleryItems.filter((g) => g.title.startsWith(filter));

  return (
    <>
      <section className="ph">
        <div className="container ph__inner">
          <span className="chip chip--brick">★ /03 Gallery</span>
          <h1 className="ph__title">
            Recent work, from<br />
            <span className="ph__title-em">Camden to Mayfair.</span>
          </h1>
          <p>
            A selection of recent installs and refits across north and central
            London. Worcester boilers, full bathrooms, system flushes, the lot.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filter */}
          <div className="filter">
            <span className="eyebrow">Filter</span>
            <div className="filter__chips">
              {categories.map((c) => (
                <button key={c} type="button" className={`filter__chip ${filter === c ? "is-active" : ""}`} onClick={() => setFilter(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery grid */}
          <div className="gal-grid">
            {visible.map((g, i) => {
              const c = colorByIndex(galleryItems.indexOf(g));
              const tag = g.title.split(" ")[0];
              const slug = tagToService[tag] || "service-repairs";
              return (
                <article key={g.title} className={`gal-card gal-card--${c}`}>
                  <header className="gal-card__head">
                    <span className="mono">/{String(galleryItems.indexOf(g) + 1).padStart(2, "0")}</span>
                    <span className="mono">{g.year}</span>
                  </header>
                  <div className="gal-card__art" aria-hidden="true">
                    <Icon name={slug.replace(/-/g, "")} size={84} strokeWidth={1.8} />
                  </div>
                  <div className="gal-card__body">
                    <h3>{g.title}</h3>
                    <p className="mono">{g.area}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {visible.length === 0 && (
            <p className="muted text-center">No items in this category.</p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section section--mustard gal-cta">
        <div className="container gal-cta__inner">
          <div>
            <span className="eyebrow" style={{ color: "var(--brick-700)" }}>★ Free quote</span>
            <h2>Yours could be next.</h2>
            <p>Send us a few details — boiler, bathroom or one of the other services — and we'll come back to you with an honest quote.</p>
          </div>
          <div className="gal-cta__btns">
            <a href={site.phoneOfficeHref} className="btn btn--ink">
              <Icon name="phone" size={14} /> {site.phoneOffice}
            </a>
            <Link to="/contact" className="btn btn--outline">Message us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
