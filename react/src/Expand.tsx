import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 展开对角 (expand) — generated from icons.json, do not edit by hand. */
export const Expand = forwardRef<SVGSVGElement, IconProps>(function Expand(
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
      <path d="M14.2 4H20v5.8M20 4l-6.4 6.4M9.8 20H4v-5.8M4 20l6.4-6.4"/>
    </svg>
  );
});
