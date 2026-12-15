import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 音乐 (music) — generated from icons.json, do not edit by hand. */
export const Music = forwardRef<SVGSVGElement, IconProps>(function Music(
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
      <path d="M9.5 18V6.2L20 4v11.8"/><circle cx="6.8" cy="18" r="2.7"/><circle cx="17.3" cy="15.8" r="2.7"/>
    </svg>
  );
});
