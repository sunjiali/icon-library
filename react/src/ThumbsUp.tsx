import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 点赞 (thumbs-up) — generated from icons.json, do not edit by hand. */
export const ThumbsUp = forwardRef<SVGSVGElement, IconProps>(function ThumbsUp(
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
      <rect x="3.5" y="11.5" width="3.6" height="8.5" rx="1"/><path d="M7.1 20v-8.3l3.9-6.9c.35-.6 1.1-.8 1.7-.45.5.3.75.95.55 1.55L12.4 9h6.1a1.7 1.7 0 0 1 1.68 2.05l-1.1 6.35A2 2 0 0 1 17.1 19H7.1"/>
    </svg>
  );
});
