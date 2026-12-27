import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 电池 (battery) — generated from icons.json, do not edit by hand. */
export const Battery = forwardRef<SVGSVGElement, IconProps>(function Battery(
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
      <rect x="2.5" y="8" width="17" height="8" rx="2"/><path d="M21.8 11v2"/><rect x="5" y="10.5" width="9" height="3" rx="1" fill="currentColor" stroke="none"/>
    </svg>
  );
});
