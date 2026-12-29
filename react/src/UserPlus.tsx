import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 添加用户 (user-plus) — generated from icons.json, do not edit by hand. */
export const UserPlus = forwardRef<SVGSVGElement, IconProps>(function UserPlus(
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
      <circle cx="10" cy="8" r="3.6"/><path d="M3.8 20c1.2-3.3 3.4-4.9 6.2-4.9 1.6 0 3 .5 4.1 1.5"/><path d="M18.5 15v6M15.5 18h6"/>
    </svg>
  );
});
