import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 夜多云 (cloud-moon) — generated from icons.json, do not edit by hand. */
export const CloudMoon = forwardRef<SVGSVGElement, IconProps>(function CloudMoon(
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
      <path d="M20.2 8.6A5.4 5.4 0 1 1 13.6 2.6a4.4 4.4 0 0 0 6.6 6Z"/><path d="M7.4 20.2h7a3.9 3.9 0 0 0 .8-7.7A5.4 5.4 0 0 0 5.1 14.4 3.3 3.3 0 0 0 7.4 20.2Z"/>
    </svg>
  );
});
