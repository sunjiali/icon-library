import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 分享 (share) — generated from icons.json, do not edit by hand. */
export const Share = forwardRef<SVGSVGElement, IconProps>(function Share(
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
      <circle cx="6" cy="12" r="2.6"/><circle cx="17" cy="5.6" r="2.6"/><circle cx="17" cy="18.4" r="2.6"/><path d="m8.3 10.8 6.4-3.9M8.3 13.2l6.4 3.9"/>
    </svg>
  );
});
