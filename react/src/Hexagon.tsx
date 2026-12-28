import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 六边形 (hexagon) — generated from icons.json, do not edit by hand. */
export const Hexagon = forwardRef<SVGSVGElement, IconProps>(function Hexagon(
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
      <path d="M12 3.4 19.5 7.7v8.6L12 20.6 4.5 16.3V7.7Z"/>
    </svg>
  );
});
