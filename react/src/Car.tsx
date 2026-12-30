import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 汽车 (car) — generated from icons.json, do not edit by hand. */
export const Car = forwardRef<SVGSVGElement, IconProps>(function Car(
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
      <path d="M3.4 16.6v-1.4c0-1 .6-1.8 1.4-1.9l1.2-.1 1.9-4.4c.4-.9 1.1-1.4 2-1.4h2.4c.9 0 1.6.5 2 1.4l1.9 4.4 1.2.1c.8.1 1.4.9 1.4 1.9v1.4"/><path d="M12.1 7.5v5.6"/><path d="M3.4 16.6h2.2M9.6 16.6h5M18.6 16.6h2.2"/><circle cx="7.6" cy="17.8" r="2"/><circle cx="16.6" cy="17.8" r="2"/>
    </svg>
  );
});
