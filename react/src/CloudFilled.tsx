import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 多云（实心） (cloud-filled) — generated from icons.json, do not edit by hand. */
export const CloudFilled = forwardRef<SVGSVGElement, IconProps>(function CloudFilled(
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
      <path d="M7.2 18.5h10.2a4.4 4.4 0 0 0 .9-8.7A6.2 6.2 0 0 0 6.4 11 3.9 3.9 0 0 0 7.2 18.5Z"/>
    </svg>
  );
});
