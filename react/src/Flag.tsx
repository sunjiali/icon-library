import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 旗帜 (flag) — generated from icons.json, do not edit by hand. */
export const Flag = forwardRef<SVGSVGElement, IconProps>(function Flag(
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
      <path d="M5.5 21V3.8"/><path d="M5.5 4.9c3-1.7 5.7 1.4 9.4.2l3.6-1.2v8.3l-3.6 1.2c-3.7 1.2-6.4-1.9-9.4-.2"/>
    </svg>
  );
});
