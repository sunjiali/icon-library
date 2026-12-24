import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 喜欢（实心） (heart-filled) — generated from icons.json, do not edit by hand. */
export const HeartFilled = forwardRef<SVGSVGElement, IconProps>(function HeartFilled(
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
      <path d="M12 20C6.4 16.2 3.6 12.8 3.6 9.4A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8.4 2.8c0 3.4-2.8 6.8-8.4 10.6Z"/>
    </svg>
  );
});
