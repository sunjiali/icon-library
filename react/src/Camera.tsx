import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 相机 (camera) — generated from icons.json, do not edit by hand. */
export const Camera = forwardRef<SVGSVGElement, IconProps>(function Camera(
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
      <rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="m8.5 7.5 1.4-2.7h4.2l1.4 2.7"/><circle cx="12" cy="13.7" r="3.4"/>
    </svg>
  );
});
