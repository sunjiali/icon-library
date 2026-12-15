import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 趋势 (chart) — generated from icons.json, do not edit by hand. */
export const Chart = forwardRef<SVGSVGElement, IconProps>(function Chart(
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
      <path d="M4 4v15.5h16"/><path d="m7 15.5 3.8-4.6 3.2 2.4L18.5 7"/><path d="M15.4 6.8h3.3v3.3"/>
    </svg>
  );
});
