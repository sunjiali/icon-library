import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 左对齐 (align-left) — generated from icons.json, do not edit by hand. */
export const AlignLeft = forwardRef<SVGSVGElement, IconProps>(function AlignLeft(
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
      <path d="M4 6h16M4 10h10.5M4 14h16M4 18h10.5"/>
    </svg>
  );
});
