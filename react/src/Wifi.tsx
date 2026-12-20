import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 无线网络 (wifi) — generated from icons.json, do not edit by hand. */
export const Wifi = forwardRef<SVGSVGElement, IconProps>(function Wifi(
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
      <path d="M3.1 9.9a12.6 12.6 0 0 1 17.8 0M5.8 12.6a8.8 8.8 0 0 1 12.4 0M8.6 15.4a4.8 4.8 0 0 1 6.8 0"/><circle cx="12" cy="18.8" r="1.3" fill="currentColor" stroke="none"/>
    </svg>
  );
});
