import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 邮件 (mail) — generated from icons.json, do not edit by hand. */
export const Mail = forwardRef<SVGSVGElement, IconProps>(function Mail(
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
      <rect x="3" y="6" width="18" height="12.5" rx="2"/><path d="m3.8 7.2 8.2 5.8 8.2-5.8"/>
    </svg>
  );
});
