import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 咖啡 (coffee) — generated from icons.json, do not edit by hand. */
export const Coffee = forwardRef<SVGSVGElement, IconProps>(function Coffee(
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
      <path d="M4.5 10h11.5v5.2a4.8 4.8 0 0 1-4.8 4.8H9.3a4.8 4.8 0 0 1-4.8-4.8Z"/><path d="M16 11.6h1.5a3.1 3.1 0 0 1 0 6.2H16"/><path d="M8.1 3.7c-.8 1.1.8 1.8 0 3M12.3 3.7c-.8 1.1.8 1.8 0 3"/>
    </svg>
  );
});
