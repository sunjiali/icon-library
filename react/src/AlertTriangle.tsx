import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 警告 (alert-triangle) — generated from icons.json, do not edit by hand. */
export const AlertTriangle = forwardRef<SVGSVGElement, IconProps>(function AlertTriangle(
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
      <path d="M12 3.9 20.7 19.3H3.3Z"/><path d="M12 10v4.1"/><circle cx="12" cy="16.9" r="1.1" fill="currentColor" stroke="none"/>
    </svg>
  );
});
