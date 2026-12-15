import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 标签 (tag) — generated from icons.json, do not edit by hand. */
export const Tag = forwardRef<SVGSVGElement, IconProps>(function Tag(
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
      <path d="M3.8 12.6V5a1.2 1.2 0 0 1 1.2-1.2h7.6L20.5 12a1.9 1.9 0 0 1 0 2.7l-5.8 5.8a1.9 1.9 0 0 1-2.7 0Z"/><circle cx="8.2" cy="8.4" r="1.5"/>
    </svg>
  );
});
