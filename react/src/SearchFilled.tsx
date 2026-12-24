import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 搜索（实心） (search-filled) — generated from icons.json, do not edit by hand. */
export const SearchFilled = forwardRef<SVGSVGElement, IconProps>(function SearchFilled(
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
      <path fillRule="evenodd" d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 2.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Z"/><path d="M16.65 14.95 20.85 19.15a1.2 1.2 0 0 1-1.7 1.7L14.95 16.65Z"/>
    </svg>
  );
});
