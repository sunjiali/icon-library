import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 播放 (play) — generated from icons.json, do not edit by hand. */
export const Play = forwardRef<SVGSVGElement, IconProps>(function Play(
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
      <path d="M8 5.2v13.6L19 12Z"/>
    </svg>
  );
});
