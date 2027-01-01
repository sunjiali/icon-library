import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 三栏 (columns) — generated from icons.json, do not edit by hand. */
export const Columns = forwardRef<SVGSVGElement, IconProps>(function Columns(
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
      <rect x="3.6" y="4" width="4.6" height="16" rx="1.4"/><rect x="9.7" y="4" width="4.6" height="16" rx="1.4"/><rect x="15.8" y="4" width="4.6" height="16" rx="1.4"/>
    </svg>
  );
});
