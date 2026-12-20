import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 井号 (hash) — generated from icons.json, do not edit by hand. */
export const Hash = forwardRef<SVGSVGElement, IconProps>(function Hash(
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
      <path d="M9.6 3.6 7.9 20.4M16.4 3.6l-1.7 16.8M4.2 9h16.4M3.6 15h16.4"/>
    </svg>
  );
});
