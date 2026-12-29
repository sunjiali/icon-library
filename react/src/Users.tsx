import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 多人 (users) — generated from icons.json, do not edit by hand. */
export const Users = forwardRef<SVGSVGElement, IconProps>(function Users(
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
      <circle cx="9.5" cy="8.5" r="3.4"/><path d="M3.5 20c1.1-3.2 3.2-4.8 6-4.8s4.9 1.6 6 4.8"/><path d="M16 5.1a3.4 3.4 0 0 1 0 6.8"/><path d="M17 15.4c1.9.5 3.2 2 3.9 4.6"/>
    </svg>
  );
});
