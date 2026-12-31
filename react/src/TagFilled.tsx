import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 标签（实心） (tag-filled) — generated from icons.json, do not edit by hand. */
export const TagFilled = forwardRef<SVGSVGElement, IconProps>(function TagFilled(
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
      <path fillRule="evenodd" d="M3.8 12.6V5a1.2 1.2 0 0 1 1.2-1.2h7.6L20.5 12a1.9 1.9 0 0 1 0 2.7l-5.8 5.8a1.9 1.9 0 0 1-2.7 0Z M8.2 6.9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/>
    </svg>
  );
});
