import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 展开 (chevron-down) — generated from icons.json, do not edit by hand. */
export const ChevronDown = forwardRef<SVGSVGElement, IconProps>(function ChevronDown(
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
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
});
