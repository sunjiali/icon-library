import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 时钟（实心） (clock-filled) — generated from icons.json, do not edit by hand. */
export const ClockFilled = forwardRef<SVGSVGElement, IconProps>(function ClockFilled(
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
      <path fillRule="evenodd" d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Z M11.2 7.2h1.6v5.6h-1.6Z M11.6 12.7l3.9 2.3-.9 1.4-3.9-2.3Z"/>
    </svg>
  );
});
