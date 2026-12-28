import type { CSSProperties, ReactNode } from "react";

/** An endless horizontal band. Children are repeated so the loop is seamless at any width. */
export default function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  /** Seconds for one full loop. */
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  const style = { "--marquee-speed": `${speed}s` } as CSSProperties;
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`} style={style}>
      <div className="marquee__track">
        {[0, 1, 2, 3].map((i) => (
          <div className="marquee__group" aria-hidden={i > 0 || undefined} key={i}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
