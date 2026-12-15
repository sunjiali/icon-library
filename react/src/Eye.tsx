import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 查看 (eye) — generated from icons.json, do not edit by hand. */
export const Eye = forwardRef<SVGSVGElement, IconProps>(function Eye(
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
      <path d="M2.8 12C5.2 6.8 8.5 4.8 12 4.8S18.8 6.8 21.2 12c-2.4 5.2-5.7 7.2-9.2 7.2S5.2 17.2 2.8 12Z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  );
});
