import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 晴间多云 (cloud-sun) — generated from icons.json, do not edit by hand. */
export const CloudSun = forwardRef<SVGSVGElement, IconProps>(function CloudSun(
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
      <circle cx="7.4" cy="7.4" r="3.3"/><path d="M7.4 2.2v1.6M2.2 7.4h1.6M3.7 3.7l1.1 1.1M11.1 3.7 10 4.8"/><path d="M9.4 20h7.2a3.9 3.9 0 0 0 .8-7.7A5.4 5.4 0 0 0 7.1 14.2 3.3 3.3 0 0 0 9.4 20Z"/>
    </svg>
  );
});
