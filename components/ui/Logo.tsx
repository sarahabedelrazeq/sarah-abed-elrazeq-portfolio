import { useId } from "react";

interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * Brand mark: a rounded form split into two halves around a `<  >` pill.
 * Drawn in currentColor with real cut-outs, so it works on any background.
 * Decorative: the parent provides the accessible name.
 */
export function Logo({ size = 32, className = "" }: LogoProps) {
  const maskId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <mask id={maskId}>
        <rect width="48" height="48" rx="16" ry="24" fill="#fff" />
        <g fill="none" stroke="#000">
          <path d="M20 0v20M28 28v20" strokeWidth="1.5" />
          <path d="M11.5 19.5 7.8 24l3.7 4.5M36.5 19.5l3.7 4.5-3.7 4.5" strokeWidth="2" />
        </g>
        <rect x="12.75" y="17.5" width="22.5" height="13" rx="6.5" fill="#000" />
      </mask>
      <rect width="48" height="48" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}
