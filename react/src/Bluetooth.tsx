import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 蓝牙 (bluetooth) — generated from icons.json, do not edit by hand. */
export const Bluetooth = forwardRef<SVGSVGElement, IconProps>(function Bluetooth(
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
      <path d="M6.5 7 17 15.8 12 20.8V3.2l5 4.8L6.5 17"/>
    </svg>
  );
});
