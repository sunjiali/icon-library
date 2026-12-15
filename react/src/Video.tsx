import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 视频 (video) — generated from icons.json, do not edit by hand. */
export const Video = forwardRef<SVGSVGElement, IconProps>(function Video(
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
      <rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.8 5-3.3v9l-5-3.3"/>
    </svg>
  );
});
