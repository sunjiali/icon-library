import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 筛选 (filter) — generated from icons.json, do not edit by hand. */
export const Filter = forwardRef<SVGSVGElement, IconProps>(function Filter(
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
      <path d="M4 5h16l-6.2 7.2V19l-3.6-2v-4.8Z"/>
    </svg>
  );
});
