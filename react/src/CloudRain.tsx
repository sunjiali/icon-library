import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 下雨 (cloud-rain) — generated from icons.json, do not edit by hand. */
export const CloudRain = forwardRef<SVGSVGElement, IconProps>(function CloudRain(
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
      <path d="M7.2 15.5h10.2a4.2 4.2 0 0 0 .9-8.3A6 6 0 0 0 6.4 8.4 3.7 3.7 0 0 0 7.2 15.5Z"/><path d="m8.5 18.2-1 2.6M12.5 18.2l-1 2.6M16.5 18.2l-1 2.6"/>
    </svg>
  );
});
