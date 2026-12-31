import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 电话（实心） (phone-filled) — generated from icons.json, do not edit by hand. */
export const PhoneFilled = forwardRef<SVGSVGElement, IconProps>(function PhoneFilled(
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
      <path d="M5.2 4h3.4l1.6 4.4-2.2 1.8a13.5 13.5 0 0 0 5.8 5.8l1.8-2.2L20 15.4v3.4a1.8 1.8 0 0 1-2 1.8C10.6 19.8 4.2 13.4 3.4 6a1.8 1.8 0 0 1 1.8-2Z"/>
    </svg>
  );
});
