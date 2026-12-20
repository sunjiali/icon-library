import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** @ 符号 (at-sign) — generated from icons.json, do not edit by hand. */
export const AtSign = forwardRef<SVGSVGElement, IconProps>(function AtSign(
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
      <circle cx="12" cy="12" r="3.3"/><path d="M15.3 9v5.4a2.7 2.7 0 0 0 5.4 0V12a8.7 8.7 0 1 0-2.9 6.4"/>
    </svg>
  );
});
