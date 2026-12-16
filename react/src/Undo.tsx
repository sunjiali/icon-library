import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 撤销 (undo) — generated from icons.json, do not edit by hand. */
export const Undo = forwardRef<SVGSVGElement, IconProps>(function Undo(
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
      <path d="M8.5 6 4.8 9.7l3.7 3.7"/><path d="M5.2 9.7h8.3a5.3 5.3 0 0 1 0 10.6h-4"/>
    </svg>
  );
});
