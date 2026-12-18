import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 办公楼 (building) — generated from icons.json, do not edit by hand. */
export const Building = forwardRef<SVGSVGElement, IconProps>(function Building(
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
      <rect x="5" y="3.8" width="9.5" height="17.2" rx="1"/><path d="M14.5 9.5h4A1.5 1.5 0 0 1 20 11v10"/><path d="M3 21h18"/><path d="M7.8 7.4h1.6M11 7.4h1.6M7.8 10.6h1.6M11 10.6h1.6M7.8 13.8h1.6M11 13.8h1.6M16.4 13.8h1.6"/><path d="M8.6 21v-3.6h2.8V21"/>
    </svg>
  );
});
