import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 循环播放 (repeat) — generated from icons.json, do not edit by hand. */
export const Repeat = forwardRef<SVGSVGElement, IconProps>(function Repeat(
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
      <path d="M17.5 6.5H7a3.5 3.5 0 0 0-3.5 3.5v1"/><path d="m14.8 3.8 2.9 2.7-2.9 2.7"/><path d="M6.5 17.5H17a3.5 3.5 0 0 0 3.5-3.5v-1"/><path d="m9.2 20.2-2.9-2.7 2.9-2.7"/>
    </svg>
  );
});
