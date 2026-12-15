import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 刷新 (refresh) — generated from icons.json, do not edit by hand. */
export const Refresh = forwardRef<SVGSVGElement, IconProps>(function Refresh(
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
      <path d="M19.6 9.2A7.8 7.8 0 1 0 20 14"/><path d="M20.2 4.2v5h-5"/>
    </svg>
  );
});
