import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 锁定 (lock) — generated from icons.json, do not edit by hand. */
export const Lock = forwardRef<SVGSVGElement, IconProps>(function Lock(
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
      <rect x="5.5" y="11" width="13" height="9.5" rx="2"/><path d="M8.6 11V8.2a3.4 3.4 0 0 1 6.8 0V11"/><circle cx="12" cy="15.6" r="1.2" fill="currentColor" stroke="none"/>
    </svg>
  );
});
