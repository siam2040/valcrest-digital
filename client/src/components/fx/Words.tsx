import { createElement, Fragment, type CSSProperties } from "react";

interface WordsProps {
  /** Wrap a phrase in *asterisks* for the serif accent; "\n" forces a line break. */
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  /** Delay before the first word, in ms. */
  delay?: number;
  /** Gap between words, in ms. */
  step?: number;
}

interface Token {
  word: string;
  em: boolean;
  br?: boolean;
}

const tokenize = (text: string): Token[] => {
  const out: Token[] = [];
  text.split("\n").forEach((line, li) => {
    if (li > 0) out.push({ word: "", em: false, br: true });
    line
      .split(/(\*[^*]+\*)/)
      .filter(Boolean)
      .forEach((seg) => {
        const em = seg.startsWith("*") && seg.endsWith("*");
        (em ? seg.slice(1, -1) : seg)
          .split(/\s+/)
          .filter(Boolean)
          .forEach((word) => out.push({ word, em }));
      });
  });
  return out;
};

/** Text that rises into place one masked word at a time. */
export default function Words({ text, as = "span", className = "", delay = 0, step = 55 }: WordsProps) {
  const tokens = tokenize(text);
  let i = 0;
  return createElement(
    as,
    {
      className: `words ${className}`,
      "data-rv": "words",
      "aria-label": text.replace(/\*/g, "").replace(/\n/g, " "),
    },
    tokens.map((t, k) => {
      if (t.br) return <br key={k} aria-hidden="true" />;
      const style = { "--t": `${delay + i++ * step}ms` } as CSSProperties;
      return (
        <Fragment key={k}>
          <span className={`w ${t.em ? "w--em" : ""}`} aria-hidden="true">
            <span className="w__i" style={style}>
              {t.word}
            </span>
          </span>{" "}
        </Fragment>
      );
    }),
  );
}
