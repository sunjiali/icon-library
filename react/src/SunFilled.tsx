import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 晴天（实心） (sun-filled) — generated from icons.json, do not edit by hand. */
export const SunFilled = forwardRef<SVGSVGElement, IconProps>(function SunFilled(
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
      <circle cx="12" cy="12" r="4.6"/><path d="M11.05 5.9V3.1h1.9v2.8Z M15.64 7.01 17.62 5.03l1.35 1.35-1.98 1.98Z M18.1 11.05h2.8v1.9h-2.8Z M16.99 15.64l1.98 1.98-1.35 1.35-1.98-1.98Z M12.95 18.1v2.8h-1.9v-2.8Z M8.36 16.99l-1.98 1.98-1.35-1.35 1.98-1.98Z M5.9 12.95H3.1v-1.9h2.8Z M7.01 8.36 5.03 6.38l1.35-1.35 1.98 1.98Z"/>
    </svg>
  );
});
