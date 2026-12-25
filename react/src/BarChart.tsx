import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 柱状图 (bar-chart) — generated from icons.json, do not edit by hand. */
export const BarChart = forwardRef<SVGSVGElement, IconProps>(function BarChart(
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
      <path d="M3.5 20.5h17"/><rect x="5.2" y="13" width="3.6" height="7.5" rx="0.8"/><rect x="10.2" y="8.5" width="3.6" height="12" rx="0.8"/><rect x="15.2" y="5.5" width="3.6" height="15" rx="0.8"/>
    </svg>
  );
});
