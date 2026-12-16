import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 剪切 (scissors) — generated from icons.json, do not edit by hand. */
export const Scissors = forwardRef<SVGSVGElement, IconProps>(function Scissors(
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
      <circle cx="7" cy="17.5" r="2.7"/><circle cx="17" cy="17.5" r="2.7"/><path d="M8.8 15.3 17.5 4M15.2 15.3 6.5 4"/><circle cx="12" cy="10.8" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
});
