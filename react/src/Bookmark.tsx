import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 书签 (bookmark) — generated from icons.json, do not edit by hand. */
export const Bookmark = forwardRef<SVGSVGElement, IconProps>(function Bookmark(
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
      <path d="M6.5 3.5h11V20L12 15.8 6.5 20Z"/>
    </svg>
  );
});
