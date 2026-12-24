import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 播放（实心） (play-filled) — generated from icons.json, do not edit by hand. */
export const PlayFilled = forwardRef<SVGSVGElement, IconProps>(function PlayFilled(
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
      fill={color}
      stroke="none"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M9.6 5.1 19.3 11a1.3 1.3 0 0 1 0 2.2L9.6 18.9A1.4 1.4 0 0 1 7.5 17.7V6.3a1.4 1.4 0 0 1 2.1-1.2Z"/>
    </svg>
  );
});
