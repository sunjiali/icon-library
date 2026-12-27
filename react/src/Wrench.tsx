import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 扳手 (wrench) — generated from icons.json, do not edit by hand. */
export const Wrench = forwardRef<SVGSVGElement, IconProps>(function Wrench(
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
      <path d="M16.4 3.6 15 8l5.4-.4a5 5 0 0 1-6.9 5.5L6.8 19.8a1.8 1.8 0 0 1-2.6-2.6l6.7-6.7a5 5 0 0 1 5.5-6.9Z"/>
    </svg>
  );
});
