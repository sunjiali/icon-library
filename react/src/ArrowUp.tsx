import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 向上 (arrow-up) — generated from icons.json, do not edit by hand. */
export const ArrowUp = forwardRef<SVGSVGElement, IconProps>(function ArrowUp(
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
      <path d="M12 20V5M6 10.5l6-6 6 6"/>
    </svg>
  );
});
