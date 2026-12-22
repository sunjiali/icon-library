import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 帮助 (help-circle) — generated from icons.json, do not edit by hand. */
export const HelpCircle = forwardRef<SVGSVGElement, IconProps>(function HelpCircle(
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
      <circle cx="12" cy="12" r="8.6"/><path d="M9.7 9.3a2.5 2.5 0 1 1 3.6 2.2c-.9.4-1.3 1-1.3 2.1"/><circle cx="12" cy="16.9" r="1.1" fill="currentColor" stroke="none"/>
    </svg>
  );
});
