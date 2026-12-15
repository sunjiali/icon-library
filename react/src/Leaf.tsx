import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 叶子 (leaf) — generated from icons.json, do not edit by hand. */
export const Leaf = forwardRef<SVGSVGElement, IconProps>(function Leaf(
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
      <path d="M5.5 18.5C5.5 10 11 4.8 20 4c.6 9-4.4 14.8-13 15"/><path d="M5.5 18.5C8 13.5 11.5 9.8 16.5 7"/>
    </svg>
  );
});
