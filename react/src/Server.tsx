import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 服务器 (server) — generated from icons.json, do not edit by hand. */
export const Server = forwardRef<SVGSVGElement, IconProps>(function Server(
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
      <rect x="4" y="4" width="16" height="6.8" rx="1.8"/><rect x="4" y="13.2" width="16" height="6.8" rx="1.8"/><circle cx="7.4" cy="7.4" r="1" fill="currentColor" stroke="none"/><circle cx="7.4" cy="16.6" r="1" fill="currentColor" stroke="none"/><path d="M11 7.4h6M11 16.6h6"/>
    </svg>
  );
});
