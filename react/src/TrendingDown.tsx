import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 下跌趋势 (trending-down) — generated from icons.json, do not edit by hand. */
export const TrendingDown = forwardRef<SVGSVGElement, IconProps>(function TrendingDown(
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
      <path d="m3.5 6.5 5.5 5.5 3.5-3.5 7 7"/><path d="M19.5 11v4.5H15"/>
    </svg>
  );
});
