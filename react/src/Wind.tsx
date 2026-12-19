import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 风 (wind) — generated from icons.json, do not edit by hand. */
export const Wind = forwardRef<SVGSVGElement, IconProps>(function Wind(
  { size = 24, strokeWidth = 1.5, color = "currentColor", className, ...props },
  ref,
) {
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M3.5 8h8.8c2 0 3.2-1.2 3.2-2.7 0-1.3-1-2.3-2.3-2.3-1.1 0-2 .8-2.2 1.9"/><path d="M3.5 12.8h12.8c2 0 3.2 1.2 3.2 2.7 0 1.3-1 2.3-2.3 2.3-1.1 0-2-.8-2.2-1.9"/><path d="M3.5 17.6h6"/>
    </svg>
  );
});
