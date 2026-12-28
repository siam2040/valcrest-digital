import type { CSSProperties, ReactNode } from "react";
import type { Project } from "@/lib/projects";
import ProjectCover from "./ProjectCover";

/** Presentation boards for a case study, generated from the project's own theme. */

const themeVars = (p: Project) =>
  ({
    "--p-bg": p.theme.bg,
    "--p-fg": p.theme.fg,
    "--p-accent": p.theme.accent,
    "--p-soft": p.theme.soft,
  }) as CSSProperties;

const fontClass = (p: Project) => `pf-${p.theme.font}`;

function Board({
  project,
  children,
  className = "",
  tone = "soft",
}: {
  project: Project;
  children: ReactNode;
  className?: string;
  tone?: "soft" | "bg" | "accent";
}) {
  return (
    <div className={`board board--${tone} ${className}`} style={themeVars(project)} data-rv="clip">
      {children}
    </div>
  );
}

/** The launch site, shown in a browser window. */
export function SiteBoard({ project }: { project: Project }) {
  const host = `${project.slug === "kinetic" ? "nordkinetic" : project.slug}.com`;
  return (
    <Board project={project} className="board--site">
      <div className="browser">
        <div className="browser__bar">
          <span className="browser__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser__url">{host}</span>
        </div>
        <div className="browser__view">
          <div className="mini-nav">
            <span className={`mini-nav__brand ${fontClass(project)}`}>{project.name}</span>
            <span className="mini-nav__links">
              <i />
              <i />
              <i />
            </span>
            <span className="mini-nav__cta" />
          </div>
          <div className="mini-hero">
            <span className={`mini-hero__title ${fontClass(project)}`}>{project.tagline}</span>
            <span className="mini-hero__copy">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="mini-cover">
            <ProjectCover project={project} />
          </div>
        </div>
      </div>
    </Board>
  );
}

/** Three handsets showing the product at phone size. */
export function PhoneBoard({ project }: { project: Project }) {
  return (
    <Board project={project} tone="bg" className="board--phones">
      {[0, 1, 2].map((i) => (
        <div className={`handset handset--${i}`} key={i}>
          <div className="handset__screen">
            <div className="handset__status">
              <span>9:41</span>
              <i />
            </div>
            {i === 0 && (
              <>
                <span className={`handset__title ${fontClass(project)}`}>{project.name}</span>
                <div className="handset__cover">
                  <ProjectCover project={project} />
                </div>
                <div className="handset__lines">
                  <i />
                  <i />
                </div>
              </>
            )}
            {i === 1 && (
              <>
                <div className="handset__cover handset__cover--tall">
                  <ProjectCover project={project} />
                </div>
                <span className={`handset__title handset__title--sm ${fontClass(project)}`}>{project.tagline}</span>
                <div className="handset__cta" />
              </>
            )}
            {i === 2 && (
              <>
                <span className={`handset__title handset__title--sm ${fontClass(project)}`}>{project.sector}</span>
                <div className="handset__cards">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <b className={fontClass(project)}>{m.value}</b>
                      <small>{m.label}</small>
                    </div>
                  ))}
                </div>
                <div className="handset__cta" />
              </>
            )}
          </div>
        </div>
      ))}
    </Board>
  );
}

export function PaletteBoard({ project }: { project: Project }) {
  return (
    <Board project={project} className="board--palette">
      <span className="board__label">Colour</span>
      <div className="swatches">
        {project.palette.map((c) => (
          <div className="swatch" key={c.hex} style={{ background: c.hex }}>
            <span style={{ color: isLight(c.hex) ? "#111" : "#fff" }}>
              {c.name}
              <small>{c.hex}</small>
            </span>
          </div>
        ))}
      </div>
    </Board>
  );
}

export function TypeBoard({ project }: { project: Project }) {
  return (
    <Board project={project} tone="bg" className="board--type">
      <span className="board__label">Typography</span>
      <span className={`type-glyph ${fontClass(project)}`}>Aa</span>
      <div className="type-meta">
        <span>
          {project.typeface.display}
          <small>Display</small>
        </span>
        <span>
          {project.typeface.text}
          <small>Text &amp; interface</small>
        </span>
      </div>
      <span className={`type-line ${fontClass(project)}`}>{project.tagline}</span>
    </Board>
  );
}

export function WordmarkBoard({ project }: { project: Project }) {
  return (
    <Board project={project} tone="accent" className="board--wordmark">
      <span className="board__label">Wordmark</span>
      <span className={`wordmark-big ${fontClass(project)}`}>{project.name}</span>
      <span className="wordmark-grid" aria-hidden="true" />
    </Board>
  );
}

function isLight(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}
