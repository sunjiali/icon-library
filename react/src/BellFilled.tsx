import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 通知（实心） (bell-filled) — generated from icons.json, do not edit by hand. */
export const BellFilled = forwardRef<SVGSVGElement, IconProps>(function BellFilled(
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
      <path d="M12 3.4a7 7 0 0 1 7 7v4.4l1.8 3.6H3.2L5 14.8V10.4a7 7 0 0 1 7-7Z"/><path d="M9.9 19.6a2.1 2.1 0 0 0 4.2 0Z"/>
    </svg>
  );
});
