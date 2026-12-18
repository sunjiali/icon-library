import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 百分比 (percent) — generated from icons.json, do not edit by hand. */
export const Percent = forwardRef<SVGSVGElement, IconProps>(function Percent(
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
      <circle cx="7.6" cy="7.6" r="2.9"/><circle cx="16.4" cy="16.4" r="2.9"/><path d="M17.2 4.6 6.8 19.4"/>
    </svg>
  );
});
