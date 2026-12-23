import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 钥匙 (key) — generated from icons.json, do not edit by hand. */
export const Key = forwardRef<SVGSVGElement, IconProps>(function Key(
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
      <circle cx="7.8" cy="16.2" r="4.3"/><path d="m11 13.2 8.3-8.3"/><path d="m16.3 7.9 2.6 2.6M13.9 10.3l2 2"/>
    </svg>
  );
});
