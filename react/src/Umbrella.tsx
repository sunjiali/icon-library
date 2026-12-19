import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 雨伞 (umbrella) — generated from icons.json, do not edit by hand. */
export const Umbrella = forwardRef<SVGSVGElement, IconProps>(function Umbrella(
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
      <path d="M12 3.6v1.9"/><path d="M4 13.5a8 8 0 0 1 16 0c-1.2-1.5-2.8-1.5-4 0-1.2-1.5-2.8-1.5-4 0-1.2-1.5-2.8-1.5-4 0-1.2-1.5-2.8-1.5-4 0Z"/><path d="M12 13.5v5.2a2.6 2.6 0 0 1-5.2 0"/>
    </svg>
  );
});
