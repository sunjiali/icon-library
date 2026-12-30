import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 自行车 (bike) — generated from icons.json, do not edit by hand. */
export const Bike = forwardRef<SVGSVGElement, IconProps>(function Bike(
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
      <circle cx="6.2" cy="16.6" r="3.4"/><circle cx="17.8" cy="16.6" r="3.4"/><path d="M6.2 16.6 9.4 10h6.2l2.2 6.6"/><path d="M9.4 10l2.4 6.4H6.2"/><path d="m15.6 10-3.8 6.4"/><path d="M9.4 10l-.5-1.4"/><path d="M7.3 8.5h3.4"/><path d="M15.6 10l.7-1.9"/><path d="M14.7 7.7c1.1-.5 2.4-.3 3.2.7"/><circle cx="11.8" cy="16.4" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
});
