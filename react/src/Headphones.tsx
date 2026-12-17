import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 耳机 (headphones) — generated from icons.json, do not edit by hand. */
export const Headphones = forwardRef<SVGSVGElement, IconProps>(function Headphones(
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
      <path d="M5 16.5v-3.8a7 7 0 0 1 14 0v3.8"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/>
    </svg>
  );
});
