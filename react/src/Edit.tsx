import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 编辑 (edit) — generated from icons.json, do not edit by hand. */
export const Edit = forwardRef<SVGSVGElement, IconProps>(function Edit(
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
      <path d="M4.5 19.5 5.5 15 16.6 3.9a2.1 2.1 0 0 1 3 3L8.5 18Z"/><path d="m14.6 5.9 3 3"/>
    </svg>
  );
});
