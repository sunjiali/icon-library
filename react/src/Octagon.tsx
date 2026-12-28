import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 八边形 (octagon) — generated from icons.json, do not edit by hand. */
export const Octagon = forwardRef<SVGSVGElement, IconProps>(function Octagon(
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
      <path d="M8.2 3.8h7.6l4.4 4.4v7.6l-4.4 4.4H8.2l-4.4-4.4V8.2Z"/>
    </svg>
  );
});
