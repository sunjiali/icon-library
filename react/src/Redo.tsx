import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 重做 (redo) — generated from icons.json, do not edit by hand. */
export const Redo = forwardRef<SVGSVGElement, IconProps>(function Redo(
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
      <path d="m15.5 6 3.7 3.7-3.7 3.7"/><path d="M18.8 9.7h-8.3a5.3 5.3 0 0 0 0 10.6h4"/>
    </svg>
  );
});
