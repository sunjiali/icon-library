import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 投屏 (cast) — generated from icons.json, do not edit by hand. */
export const Cast = forwardRef<SVGSVGElement, IconProps>(function Cast(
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
      <path d="M3.5 8V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3"/><path d="M3.5 12.5a8 8 0 0 1 8 8"/><path d="M3.5 16a4.5 4.5 0 0 1 4.5 4.5"/><circle cx="4.6" cy="19.4" r="1.1" fill="currentColor" stroke="none"/>
    </svg>
  );
});
