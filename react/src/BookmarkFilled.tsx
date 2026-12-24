import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 书签（实心） (bookmark-filled) — generated from icons.json, do not edit by hand. */
export const BookmarkFilled = forwardRef<SVGSVGElement, IconProps>(function BookmarkFilled(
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
      <path d="M6.5 3.5h11V20L12 15.8 6.5 20Z"/>
    </svg>
  );
});
