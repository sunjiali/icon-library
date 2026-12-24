import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 用户（实心） (user-filled) — generated from icons.json, do not edit by hand. */
export const UserFilled = forwardRef<SVGSVGElement, IconProps>(function UserFilled(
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
      <circle cx="12" cy="8" r="4.4"/><path d="M4.2 20.6c1.2-4 4.1-6 7.8-6s6.6 2 7.8 6Z"/>
    </svg>
  );
});
