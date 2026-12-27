import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 磁铁 (magnet) — generated from icons.json, do not edit by hand. */
export const Magnet = forwardRef<SVGSVGElement, IconProps>(function Magnet(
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
      <path d="M5.5 3.5h4v9a2.5 2.5 0 0 0 5 0v-9h4v9a6.5 6.5 0 0 1-13 0Z"/><path d="M5.5 8h4M14.5 8h4"/>
    </svg>
  );
});
