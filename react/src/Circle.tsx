import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 圆形 (circle) — generated from icons.json, do not edit by hand. */
export const Circle = forwardRef<SVGSVGElement, IconProps>(function Circle(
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
      <circle cx="12" cy="12" r="8.5"/>
    </svg>
  );
});
