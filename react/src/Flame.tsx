import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 火焰 (flame) — generated from icons.json, do not edit by hand. */
export const Flame = forwardRef<SVGSVGElement, IconProps>(function Flame(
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
      <path d="M12.6 3c.6 3.4 4.6 6 4.6 10.6a5.2 5.2 0 0 1-10.4 0c0-2.6 1.4-4.4 2.9-6.1.2 1.1.8 2 1.7 2.6-.4-2.6.1-5 1.2-7.1Z"/><path d="M12 17.8a2.6 2.6 0 0 1-2.6-2.6c0-1.7 1.4-2.7 2.6-4.4 1.2 1.7 2.6 2.7 2.6 4.4A2.6 2.6 0 0 1 12 17.8Z"/>
    </svg>
  );
});
