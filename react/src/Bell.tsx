import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 通知 (bell) — generated from icons.json, do not edit by hand. */
export const Bell = forwardRef<SVGSVGElement, IconProps>(function Bell(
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
      <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.4 2.8H4.6Z"/><path d="M10.2 21a2 2 0 0 0 3.6 0"/>
    </svg>
  );
});
