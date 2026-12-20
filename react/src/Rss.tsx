import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 订阅 (rss) — generated from icons.json, do not edit by hand. */
export const Rss = forwardRef<SVGSVGElement, IconProps>(function Rss(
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
      <path d="M4.5 12a7.5 7.5 0 0 1 7.5 7.5M4.5 5.5a14 14 0 0 1 14 14"/><circle cx="5" cy="19" r="1.3" fill="currentColor" stroke="none"/>
    </svg>
  );
});
