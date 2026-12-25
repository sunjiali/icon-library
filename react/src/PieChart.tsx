import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 饼图 (pie-chart) — generated from icons.json, do not edit by hand. */
export const PieChart = forwardRef<SVGSVGElement, IconProps>(function PieChart(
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
      <path d="M10.5 13.5V6a7.5 7.5 0 1 0 7.5 7.5Z"/><path d="M13 11V3.5a7.5 7.5 0 0 1 7.5 7.5Z"/>
    </svg>
  );
});
