import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 完成 (check) — generated from icons.json, do not edit by hand. */
export const Check = forwardRef<SVGSVGElement, IconProps>(function Check(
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
      <path d="m4.5 12.5 5 5 10-11"/>
    </svg>
  );
});
