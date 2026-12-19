import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 水滴 (droplet) — generated from icons.json, do not edit by hand. */
export const Droplet = forwardRef<SVGSVGElement, IconProps>(function Droplet(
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
      <path d="M12 3.2C12 3.2 5.8 10.4 5.8 14.6a6.2 6.2 0 0 0 12.4 0C18.2 10.4 12 3.2 12 3.2Z"/><path d="M8.8 14.6a3.4 3.4 0 0 0 2.4 3.2"/>
    </svg>
  );
});
