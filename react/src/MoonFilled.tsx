import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 夜晚（实心） (moon-filled) — generated from icons.json, do not edit by hand. */
export const MoonFilled = forwardRef<SVGSVGElement, IconProps>(function MoonFilled(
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
      fill={color}
      stroke="none"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M20 14.6A8.6 8.6 0 1 1 9.4 4a7 7 0 0 0 10.6 10.6Z"/>
    </svg>
  );
});
