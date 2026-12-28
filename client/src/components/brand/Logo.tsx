export function SparklesPair({ className = "logo__sparkles" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <path d="M11 3L13.4 9.6L20 12L13.4 14.4L11 21L8.6 14.4L2 12L8.6 9.6L11 3Z" fill="currentColor" />
      <path d="M22.5 1L23.9 4.6L27.5 6L23.9 7.4L22.5 11L21.1 7.4L17.5 6L21.1 4.6L22.5 1Z" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`} aria-label="Valcrest Digital">
      <img
        src="/assets/valcrest-logo.png"
        alt="Valcrest Digital"
        className="logo__img logo__img--light"
        width={1578}
        height={275}
      />
      <img
        src="/assets/valcrest-logo-dark.png"
        alt="Valcrest Digital"
        className="logo__img logo__img--dark"
        width={1578}
        height={275}
      />
    </span>
  );
}
