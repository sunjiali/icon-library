import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 禁止 (ban) — generated from icons.json, do not edit by hand. */
export const Ban = forwardRef<SVGSVGElement, IconProps>(function Ban(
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
      <circle cx="12" cy="12" r="8.6"/><path d="m5.9 5.9 12.2 12.2"/>
    </svg>
  );
});
