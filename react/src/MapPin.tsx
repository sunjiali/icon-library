import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 定位 (map-pin) — generated from icons.json, do not edit by hand. */
export const MapPin = forwardRef<SVGSVGElement, IconProps>(function MapPin(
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
      <path d="M12 21s-6.4-5.4-6.4-10.8a6.4 6.4 0 0 1 12.8 0C18.4 15.6 12 21 12 21Z"/><circle cx="12" cy="10.2" r="2.4"/>
    </svg>
  );
});
