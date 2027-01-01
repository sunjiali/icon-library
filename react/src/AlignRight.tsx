import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 右对齐 (align-right) — generated from icons.json, do not edit by hand. */
export const AlignRight = forwardRef<SVGSVGElement, IconProps>(function AlignRight(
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
      <path d="M4 6h16M9.5 10H20M4 14h16M9.5 18H20"/>
    </svg>
  );
});
