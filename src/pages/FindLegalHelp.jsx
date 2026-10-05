import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AREAS, LOCATIONS, TYPES, ORGS } from "./helpData";
import "./FindLegalHelp.css";

const areaLabel = (id) => AREAS.find((a) => a.id === id)?.label || id;
const initials = (name) =>
  name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

export default function FindLegalHelp() {
  // Filters live in the URL, so the AI chat can link here, e.g.
  // /find-help?area=criminal,human-rights&location=Lagos
  const [params, setParams] = useSearchParams();
  const areas = (params.get("area") || "").split(",").filter(Boolean);
  const location = params.get("location") || "";
  const types = (params.get("type") || "").split(",").filter(Boolean);
  const q = params.get("q") || "";

  const [drawer, setDrawer] = useState(false);
  const [selected, setSelected] = useState(null);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    const v = Array.isArray(value) ? value.join(",") : value;
    v ? next.set(key, v) : next.delete(key);
    setParams(next, { replace: true });
  };
  const toggle = (list, item) =>
    list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
  const clearAll = () => setParams({}, { replace: true });

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ORGS.filter((o) => {
      if (areas.length && !areas.some((a) => o.areas.includes(a))) return false;
      if (location && o.city !== location) return false;
      if (types.length && !types.includes(o.type)) return false;
      if (needle) {
        const hay = [o.name, o.city, o.blurb, o.about, ...o.areas.map(areaLabel)]
          .join(" ").toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [q, areas.join(), location, types.join()]);

  const activeCount = areas.length + types.length + (location ? 1 : 0);

  const filters = (
    <>
      <label className="fh-field">
        <span>Location</span>
        <select value={location} onChange={(e) => update("location", e.target.value)}>
          <option value="">All locations</option>
          {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </label>
      <label className="fh-field">
        <span>Practice area</span>
        <select
          value={areas[0] || ""}
          onChange={(e) => update("area", e.target.value ? [e.target.value] : [])}
        >
          <option value="">All areas</option>
          {AREAS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
        </select>
      </label>
      <fieldset className="fh-field">
        <legend>Organisation type</legend>
        {TYPES.map((t) => (
          <label key={t} className="fh-check">
            <input
              type="checkbox"
              checked={types.includes(t)}
              onChange={() => update("type", toggle(types, t))}
            />
            {t}
          </label>
        ))}
      </fieldset>
      {activeCount > 0 && <button className="fh-clear" onClick={clearAll}>Clear all filters</button>}
    </>
  );

  return (
    <div className="fh">
      <header className="fh-hero">
        <h1>Find Legal Help</h1>
        <p>Connect with legal professionals and organisations that can help you understand and protect your rights.</p>
        <input
          className="fh-search"
          type="search"
          placeholder="Search by name, issue or location..."
          value={q}
          onChange={(e) => update("q", e.target.value)}
          aria-label="Search legal help"
        />
      </header>

      <section className="fh-chips-wrap">
        <h2>What kind of help do you need?</h2>
        <div className="fh-chips">
          {AREAS.map((a) => (
            <button
              key={a.id}
              className={"fh-chip" + (areas.includes(a.id) ? " on" : "")}
              onClick={() => update("area", toggle(areas, a.id))}
              aria-pressed={areas.includes(a.id)}
            >
              <span aria-hidden="true">{a.icon}</span> {a.label}
            </button>
          ))}
        </div>
      </section>

      <div className="fh-body">
        <aside className="fh-sidebar">
          <h3>Filters</h3>
          {filters}
        </aside>

        <main className="fh-results">
          <div className="fh-results-head">
            <p><strong>{results.length}</strong> legal {results.length === 1 ? "professional or organisation" : "professionals & organisations"} found</p>
            <button className="fh-filter-btn" onClick={() => setDrawer(true)}>
              Filters{activeCount > 0 ? ` (${activeCount})` : ""}
            </button>
          </div>

          {results.length === 0 ? (
            <div className="fh-empty">
              <h3>No matches yet</h3>
              <p>Try removing a filter or choosing "Other" to widen your search.</p>
              <button className="fh-clear" onClick={clearAll}>Clear all filters</button>
            </div>
          ) : (
            results.map((o) => (
              <article className="fh-card" key={o.id}>
                <div className="fh-card-top">
                  <div className="fh-logo" aria-hidden="true">{initials(o.name)}</div>
                  <div>
                    <h3>{o.name}</h3>
                    {o.verified
                      ? <span className="fh-verified">✓ Verified profile</span>
                      : <span className="fh-unverified">{o.type}</span>}
                  </div>
                </div>
                <p className="fh-areas">{o.areas.map(areaLabel).join(" • ")}</p>
                <p className="fh-loc">📍 {o.city}, Nigeria</p>
                <p className="fh-blurb">{o.blurb}</p>
                <div className="fh-card-actions">
                  <button className="fh-btn-outline" onClick={() => setSelected(o)}>View profile</button>
                  <a className="fh-btn-gold" href={`mailto:${o.email}`}>Contact</a>
                </div>
              </article>
            ))
          )}
        </main>
      </div>

      {drawer && (
        <div className="fh-overlay" onClick={() => setDrawer(false)}>
          <div className="fh-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="fh-drawer-head">
              <h3>Filters</h3>
              <button onClick={() => setDrawer(false)} aria-label="Close filters">✕</button>
            </div>
            {filters}
            <button className="fh-btn-gold fh-apply" onClick={() => setDrawer(false)}>
              Show {results.length} results
            </button>
          </div>
        </div>
      )}

      {selected && (
        <div className="fh-overlay fh-center" onClick={() => setSelected(null)}>
          <div className="fh-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="fh-close" onClick={() => setSelected(null)} aria-label="Close profile">✕</button>
            <div className="fh-card-top">
              <div className="fh-logo big" aria-hidden="true">{initials(selected.name)}</div>
              <div>
                <h2>{selected.name}</h2>
                <p className="fh-loc">{selected.type} · 📍 {selected.city}, Nigeria</p>
                {selected.verified && <span className="fh-verified">✓ Verified profile</span>}
              </div>
            </div>

            <h4>About</h4>
            <p>{selected.about}</p>

            <h4>Areas of practice</h4>
            <div className="fh-tags">
              {selected.areas.map((a) => <span key={a}>{areaLabel(a)}</span>)}
            </div>

            <div className="fh-relevant">
              <h4>Why this may be relevant</h4>
              <p>This organisation may be relevant if you are seeking assistance with {selected.relevant}</p>
            </div>

            <h4>Contact</h4>
            <p className="fh-contact">
              <a href={`mailto:${selected.email}`}>{selected.email}</a><br />
              <a href={`tel:${selected.phone.replace(/\s/g, "")}`}>{selected.phone}</a>
            </p>

            <p className="fh-note">
              LexNaija provides general information and is not a law firm. Contacting an organisation does not create a lawyer–client relationship until they confirm they are acting for you.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
