import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 闪电（实心） (zap-filled) — generated from icons.json, do not edit by hand. */
export const ZapFilled = forwardRef<SVGSVGElement, IconProps>(function ZapFilled(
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
      <path d="M13.2 2.8 5.2 13.4h5L9.4 21.2l8.4-10.9h-5.2Z"/>
    </svg>
  );
});
