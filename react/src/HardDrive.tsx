import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 硬盘 (hard-drive) — generated from icons.json, do not edit by hand. */
export const HardDrive = forwardRef<SVGSVGElement, IconProps>(function HardDrive(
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
      <rect x="3.5" y="7" width="17" height="10" rx="2"/><path d="M6.5 12h5.5"/><circle cx="16.8" cy="12" r="1.1" fill="currentColor" stroke="none"/>
    </svg>
  );
});
