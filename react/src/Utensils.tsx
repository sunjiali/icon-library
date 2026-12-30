import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 餐具 (utensils) — generated from icons.json, do not edit by hand. */
export const Utensils = forwardRef<SVGSVGElement, IconProps>(function Utensils(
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
      <path d="M6 3.8v4.2c0 2 1 3.2 1.8 3.6v8.6"/><path d="M9.6 3.8v4.2c0 2-1 3.2-1.8 3.6"/><path d="M7.8 3.8v4.8"/><path d="M17.4 3.8v16.4"/><path d="M17.4 3.8c-2.9 2.2-3.9 6.4-2.2 10.4.4 1 1.2 1.6 2.2 1.8"/>
    </svg>
  );
});
