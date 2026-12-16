import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 打印 (printer) — generated from icons.json, do not edit by hand. */
export const Printer = forwardRef<SVGSVGElement, IconProps>(function Printer(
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
      <path d="M7 8V3.8h10V8"/><rect x="3.8" y="8" width="16.4" height="8" rx="2"/><path d="M7 13.5h10v6.7H7Z"/><path d="M9.5 17h5"/><circle cx="17" cy="11" r="0.9" fill="currentColor" stroke="none"/>
    </svg>
  );
});
