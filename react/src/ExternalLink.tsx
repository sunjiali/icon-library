import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 外部链接 (external-link) — generated from icons.json, do not edit by hand. */
export const ExternalLink = forwardRef<SVGSVGElement, IconProps>(function ExternalLink(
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
      <path d="M14 4h6v6"/><path d="M20 4 11.5 12.5"/><path d="M19 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7a1.5 1.5 0 0 1 1.5-1.5H11"/>
    </svg>
  );
});
