import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 方形 (square) — generated from icons.json, do not edit by hand. */
export const Square = forwardRef<SVGSVGElement, IconProps>(function Square(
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
      <rect x="4" y="4" width="16" height="16" rx="2"/>
    </svg>
  );
});
