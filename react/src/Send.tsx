import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 发送 (send) — generated from icons.json, do not edit by hand. */
export const Send = forwardRef<SVGSVGElement, IconProps>(function Send(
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
      <path d="M20.5 3.5 10.8 13.2M20.5 3.5 14.2 20.5l-3.4-7.3-7.3-3.4Z"/>
    </svg>
  );
});
