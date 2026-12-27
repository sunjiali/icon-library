import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 尺子 (ruler) — generated from icons.json, do not edit by hand. */
export const Ruler = forwardRef<SVGSVGElement, IconProps>(function Ruler(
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
      <path d="M3.5 16.5 16.5 3.5l4 4-13 13Z"/><path d="m7 13 1.4 1.4M10.5 9.5l1.4 1.4M14 6l1.4 1.4"/>
    </svg>
  );
});
