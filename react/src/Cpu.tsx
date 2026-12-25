import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 处理器 (cpu) — generated from icons.json, do not edit by hand. */
export const Cpu = forwardRef<SVGSVGElement, IconProps>(function Cpu(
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
      <rect x="7" y="7" width="10" height="10" rx="1.8"/><rect x="10.2" y="10.2" width="3.6" height="3.6" rx="0.8"/><path d="M9.5 4v3M14.5 4v3M9.5 17v3M14.5 17v3M4 9.5h3M4 14.5h3M17 9.5h3M17 14.5h3"/>
    </svg>
  );
});
