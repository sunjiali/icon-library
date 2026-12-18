import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 小票 (receipt) — generated from icons.json, do not edit by hand. */
export const Receipt = forwardRef<SVGSVGElement, IconProps>(function Receipt(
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
      <path d="M6.5 3.5h11v17l-1.8-1.4-1.9 1.4-1.8-1.4-1.9 1.4-1.8-1.4-1.8 1.4Z"/><path d="M9.5 8h5M9.5 11.5h5M9.5 15h3"/>
    </svg>
  );
});
