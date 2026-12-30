import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 床 (bed) — generated from icons.json, do not edit by hand. */
export const Bed = forwardRef<SVGSVGElement, IconProps>(function Bed(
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
      <path d="M4.2 20V5.6"/><path d="M20.2 20v-7.4"/><rect x="6.2" y="11.4" width="4.6" height="3.4" rx="1.4"/><path d="M11.6 14.8c.6-1.7 2.1-2.8 4-2.8h4.6"/><path d="M4.2 14.8h16"/><path d="M4.2 17.6h16"/>
    </svg>
  );
});
