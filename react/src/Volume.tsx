import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 音量 (volume) — generated from icons.json, do not edit by hand. */
export const Volume = forwardRef<SVGSVGElement, IconProps>(function Volume(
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
      <path d="M4 10v4h3.4L13 18.6V5.4L7.4 10Z"/><path d="M16.2 9.6a3.8 3.8 0 0 1 0 4.8M18.6 7.2a7.2 7.2 0 0 1 0 9.6"/>
    </svg>
  );
});
