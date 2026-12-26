import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 雷阵雨 (cloud-lightning) — generated from icons.json, do not edit by hand. */
export const CloudLightning = forwardRef<SVGSVGElement, IconProps>(function CloudLightning(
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
      <path d="M7.2 14.8h10.2a4.2 4.2 0 0 0 .9-8.3A6 6 0 0 0 6.4 7.7 3.7 3.7 0 0 0 7.2 14.8Z"/><path d="M13.8 13.2 9.4 18.8h3l-1.4 3.4 4.4-5.9h-3Z"/>
    </svg>
  );
});
