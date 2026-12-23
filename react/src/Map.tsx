import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 地图 (map) — generated from icons.json, do not edit by hand. */
export const Map = forwardRef<SVGSVGElement, IconProps>(function Map(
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
      <path d="M8.5 4.6 3.8 6.6v12.8l4.7-2 7 2 4.7-2V4.6l-4.7 2Z"/><path d="M8.5 4.6v12.8M15.5 6.6v12.8"/>
    </svg>
  );
});
