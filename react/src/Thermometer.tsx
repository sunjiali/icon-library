import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 温度计 (thermometer) — generated from icons.json, do not edit by hand. */
export const Thermometer = forwardRef<SVGSVGElement, IconProps>(function Thermometer(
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
      <path d="M10 13.5V4.2a2 2 0 0 1 4 0v9.3a4.2 4.2 0 1 1-4 0Z"/><path d="M12 15.7V8.5"/><circle cx="12" cy="17.2" r="1.5" fill="currentColor" stroke="none"/>
    </svg>
  );
});
