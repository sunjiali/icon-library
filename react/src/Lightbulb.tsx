import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 灯泡 (lightbulb) — generated from icons.json, do not edit by hand. */
export const Lightbulb = forwardRef<SVGSVGElement, IconProps>(function Lightbulb(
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
      <path d="M12 3a6.2 6.2 0 0 1 3.6 11.2c-.7.6-1.1 1.3-1.1 2.3h-5c0-1-.4-1.7-1.1-2.3A6.2 6.2 0 0 1 12 3Z"/><path d="m10.2 13.2 1.8-2 1.8 2"/><path d="M9.8 19.5h4.4M10.6 21.5h2.8"/>
    </svg>
  );
});
