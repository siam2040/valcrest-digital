import type { ReactElement } from "react";
import type { Project } from "@/lib/projects";

/**
 * Art-directed covers, drawn entirely in markup and CSS.
 *
 * Every measurement inside a cover is relative to the cover itself (container
 * query units), so the same artwork holds together as a small card, a browser
 * mock-up thumbnail or a full-screen hero, and can animate between them.
 */

function Aurel() {
  return (
    <>
      <svg className="au-rings" viewBox="0 0 400 400" aria-hidden="true">
        {[36, 68, 100, 132, 164, 196].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} />
        ))}
        <path className="au-rings__arc" d="M200 68 A132 132 0 0 1 332 200" />
        <circle className="au-rings__dot" cx="332" cy="200" r="5" />
      </svg>
      <span className="cv-kicker">Private wealth, composed</span>
      <span className="au-word">Aurel</span>
      <div className="au-card">
        <span className="au-card__label">Total wealth</span>
        <span className="au-card__value">€ 4,812,640</span>
        <svg className="au-card__chart" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
          <path className="au-card__area" d="M0 48 C20 44 30 50 48 40 S80 30 100 34 130 14 150 18 185 6 200 4 V60 H0 Z" />
          <path d="M0 48 C20 44 30 50 48 40 S80 30 100 34 130 14 150 18 185 6 200 4" />
        </svg>
        <span className="au-card__delta">
          <i />
          +8.4% this year
        </span>
      </div>
    </>
  );
}

function Halden() {
  return (
    <>
      <div className="ha-sun" />
      <div className="ha-ground" />
      <div className="ha-arch ha-arch--a" />
      <div className="ha-arch ha-arch--b" />
      <div className="ha-arch ha-arch--c" />
      <span className="cv-kicker">Arkitekter — Oslo</span>
      <span className="ha-word">Halden</span>
      <span className="ha-note">Fjordhuset · Section A—A · 1:200</span>
    </>
  );
}

function Lumen() {
  return (
    <>
      <div className="lu-glow" />
      <div className="lu-cord" />
      <div className="lu-orb" />
      <div className="lu-floor" />
      <span className="cv-kicker">Atelier — Copenhagen</span>
      <span className="lu-word">Lumen</span>
      <div className="lu-tag">
        <span>Orb pendant Nº 4</span>
        <small>Hand-blown opal glass</small>
        <b>€ 1,240</b>
      </div>
    </>
  );
}

function Solace() {
  return (
    <>
      <div className="so-blob so-blob--a" />
      <div className="so-blob so-blob--b" />
      <span className="cv-kicker">A softer way to end the day</span>
      <span className="so-word">solace</span>
      <div className="so-phone so-phone--a">
        <div className="so-screen">
          <span className="so-time">22:40</span>
          <div className="so-breath">
            <i />
            <i />
            <i />
          </div>
          <span className="so-cap">Breathe out</span>
          <span className="so-sub">Evening wind-down · 12 min</span>
        </div>
      </div>
      <div className="so-phone so-phone--b">
        <div className="so-screen so-screen--list">
          <span className="so-h">Tonight</span>
          {["Wind-down", "Body scan", "Rain on slate"].map((label, i) => (
            <div className="so-row" key={label}>
              <b className={`so-dot so-dot--${i}`} />
              <span>
                {label}
                <small>{[12, 18, 45][i]} min</small>
              </span>
            </div>
          ))}
          <div className="so-pill">Begin</div>
        </div>
      </div>
    </>
  );
}

function Meridian() {
  return (
    <>
      <div className="me-stars" />
      <div className="me-sun" />
      <svg className="me-arc" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-10 196 Q190 -30 410 96" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="cv-kicker">All-suite long haul</span>
      <span className="me-word">Meridian</span>
      <div className="me-pass">
        <div className="me-pass__route">
          <div>
            <small>From</small>
            <b>GVA</b>
          </div>
          <i />
          <div>
            <small>To</small>
            <b>HND</b>
          </div>
        </div>
        <div className="me-pass__meta">
          <span>Suite 2A</span>
          <span>MR 011</span>
          <span>21:40</span>
        </div>
      </div>
    </>
  );
}

function Kinetic() {
  return (
    <>
      <div className="ki-lines" />
      <div className="ki-wheel">
        <i />
      </div>
      <span className="cv-kicker">Nord — K1 commuter</span>
      <span className="ki-word">Kinetic</span>
      <div className="ki-chips">
        <span>0–45 km/h</span>
        <span>2.9 s</span>
        <span>120 km</span>
      </div>
    </>
  );
}

const ART: Record<string, () => ReactElement> = {
  aurel: Aurel,
  halden: Halden,
  lumen: Lumen,
  solace: Solace,
  meridian: Meridian,
  kinetic: Kinetic,
};

export default function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
  const Art = ART[project.slug];
  return (
    <div className={`cover cover--${project.slug} ${className}`} role="img" aria-label={`${project.name} cover artwork`}>
      {Art ? <Art /> : null}
    </div>
  );
}
