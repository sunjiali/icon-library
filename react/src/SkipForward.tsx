import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 下一首 (skip-forward) — generated from icons.json, do not edit by hand. */
export const SkipForward = forwardRef<SVGSVGElement, IconProps>(function SkipForward(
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
      <path d="M6 5.5v13l9.5-6.5Z"/><path d="M18.5 5.5v13"/>
    </svg>
  );
});
