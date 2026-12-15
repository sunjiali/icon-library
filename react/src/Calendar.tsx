import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 日历 (calendar) — generated from icons.json, do not edit by hand. */
export const Calendar = forwardRef<SVGSVGElement, IconProps>(function Calendar(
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
      <rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10.5h16M8.2 3.8V7M15.8 3.8V7"/>
    </svg>
  );
});
