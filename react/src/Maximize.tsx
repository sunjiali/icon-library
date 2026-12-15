import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 全屏 (maximize) — generated from icons.json, do not edit by hand. */
export const Maximize = forwardRef<SVGSVGElement, IconProps>(function Maximize(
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
      <path d="M9 4H4v5M15 4h5v5M15 20h5v-5M9 20H4v-5"/>
    </svg>
  );
});
