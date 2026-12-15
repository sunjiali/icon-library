import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 搜索 (search) — generated from icons.json, do not edit by hand. */
export const Search = forwardRef<SVGSVGElement, IconProps>(function Search(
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
      <circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/>
    </svg>
  );
});
