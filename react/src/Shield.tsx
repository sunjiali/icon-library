import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 安全 (shield) — generated from icons.json, do not edit by hand. */
export const Shield = forwardRef<SVGSVGElement, IconProps>(function Shield(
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
      <path d="M12 3.2 19 5.8v5.4c0 4.8-2.9 8.2-7 9.8-4.1-1.6-7-5-7-9.8V5.8Z"/><path d="m8.8 11.8 2.2 2.2 4.2-4.4"/>
    </svg>
  );
});
