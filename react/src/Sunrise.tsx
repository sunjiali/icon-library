import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 日出 (sunrise) — generated from icons.json, do not edit by hand. */
export const Sunrise = forwardRef<SVGSVGElement, IconProps>(function Sunrise(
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
      <path d="M12 8.2V3.6M9.7 5.9 12 3.6l2.3 2.3"/><path d="M5 9l1.5 1.5M19 9l-1.5 1.5M3.6 14h2.2M17.8 14h2.2"/><path d="M7.2 17a4.8 4.8 0 0 1 9.6 0"/><path d="M3.5 20.4h17"/>
    </svg>
  );
});
