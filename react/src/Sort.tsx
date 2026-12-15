import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 排序 (sort) — generated from icons.json, do not edit by hand. */
export const Sort = forwardRef<SVGSVGElement, IconProps>(function Sort(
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
      <path d="M8 19V6"/><path d="m4.8 9.2 3.2-3.2 3.2 3.2"/><path d="M16 5v13"/><path d="m12.8 14.8 3.2 3.2 3.2-3.2"/>
    </svg>
  );
});
