import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 山峰 (mountain) — generated from icons.json, do not edit by hand. */
export const Mountain = forwardRef<SVGSVGElement, IconProps>(function Mountain(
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
      <path d="M2.8 19.8 9.2 5.8l3.8 6.6 2.6-3.4 5.6 10.8Z"/><path d="m7.3 10 1.3 1.2 1.2-1 1.8 1"/>
    </svg>
  );
});
