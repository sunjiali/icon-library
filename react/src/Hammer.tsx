import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 锤子 (hammer) — generated from icons.json, do not edit by hand. */
export const Hammer = forwardRef<SVGSVGElement, IconProps>(function Hammer(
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
      <path d="M2.4 11.2C2 7.6 3.2 5 5.6 4h13.2a1.6 1.6 0 0 1 1.6 1.6v2.8a1.6 1.6 0 0 1-1.6 1.6H9.4c-2.1.1-4 .8-5.6 2.2-.5.5-1.3.2-1.4-1Z"/><path d="M10.4 10v8.5a1.6 1.6 0 0 0 3.2 0V10"/>
    </svg>
  );
});
