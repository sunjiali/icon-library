import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 居中对齐 (align-center) — generated from icons.json, do not edit by hand. */
export const AlignCenter = forwardRef<SVGSVGElement, IconProps>(function AlignCenter(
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
      <path d="M4 6h16M6.8 10h10.4M4 14h16M6.8 18h10.4"/>
    </svg>
  );
});
