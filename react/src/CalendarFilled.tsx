import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 日历（实心） (calendar-filled) — generated from icons.json, do not edit by hand. */
export const CalendarFilled = forwardRef<SVGSVGElement, IconProps>(function CalendarFilled(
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
      <rect x="7.2" y="3.4" width="2" height="4" rx="1"/><rect x="14.8" y="3.4" width="2" height="4" rx="1"/><path fillRule="evenodd" d="M6 6h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M4 9.8h16v1.3H4Z M8 13.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z M12 13.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z M16 13.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/>
    </svg>
  );
});
