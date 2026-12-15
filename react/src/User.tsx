import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 用户 (user) — generated from icons.json, do not edit by hand. */
export const User = forwardRef<SVGSVGElement, IconProps>(function User(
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
      <circle cx="12" cy="8" r="3.8"/><path d="M5 20c1.4-3.4 3.9-5 7-5s5.6 1.6 7 5"/>
    </svg>
  );
});
