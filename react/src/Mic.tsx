import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 麦克风 (mic) — generated from icons.json, do not edit by hand. */
export const Mic = forwardRef<SVGSVGElement, IconProps>(function Mic(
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
      <rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.8 11a6.2 6.2 0 0 0 12.4 0M12 17.4V21M8.6 21h6.8"/>
    </svg>
  );
});
