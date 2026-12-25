import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 数据库 (database) — generated from icons.json, do not edit by hand. */
export const Database = forwardRef<SVGSVGElement, IconProps>(function Database(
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
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13a7.5 2.8 0 0 0 15 0v-13"/><path d="M4.5 12a7.5 2.8 0 0 0 15 0"/>
    </svg>
  );
});
