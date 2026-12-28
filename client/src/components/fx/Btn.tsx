import { type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { rippleFrom } from "@/lib/ripple";
import { TLink } from "./Transition";

interface BtnProps {
  children: ReactNode;
  href?: string;
  /** Use a plain anchor (mailto:, external) instead of an in-app transition. */
  external?: boolean;
  variant?: "solid" | "outline" | "accent";
  size?: "md" | "lg";
  arrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

/** Sets the origin of the liquid fill to wherever the pointer came in. */
const setOrigin = (e: PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--fx", `${e.clientX - r.left}px`);
  el.style.setProperty("--fy", `${e.clientY - r.top}px`);
};

const enter = (e: PointerEvent<HTMLElement>) => {
  setOrigin(e);
  if (e.pointerType === "mouse") rippleFrom(e.currentTarget, 0.035);
};

/** The site's button: fills like liquid from the pointer and ripples the page. */
export default function Btn({
  children,
  href,
  external,
  variant = "solid",
  size = "md",
  arrow = true,
  type = "button",
  disabled,
  className = "",
  onClick,
}: BtnProps) {
  const cls = `btn btn--${variant} btn--${size} ${className}`;
  const inner = (
    <>
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__label">{children}</span>
      {arrow && (
        <span className="btn__icon" aria-hidden="true">
          <ArrowUpRight size={size === "lg" ? 20 : 16} strokeWidth={1.75} />
          <ArrowUpRight size={size === "lg" ? 20 : 16} strokeWidth={1.75} />
        </span>
      )}
    </>
  );
  const shared = { className: cls, onPointerEnter: enter, onPointerLeave: setOrigin, style: {} as CSSProperties };

  if (href && external) {
    const outbound = /^https?:/.test(href);
    return (
      <a
        href={href}
        target={outbound ? "_blank" : undefined}
        rel={outbound ? "noreferrer" : undefined}
        onClick={onClick}
        {...shared}
      >
        {inner}
      </a>
    );
  }
  if (href) {
    return (
      <TLink href={href} onClick={onClick} {...shared}>
        {inner}
      </TLink>
    );
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} {...shared}>
      {inner}
    </button>
  );
}
