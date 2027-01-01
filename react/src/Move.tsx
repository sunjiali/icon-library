import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 移动 (move) — generated from icons.json, do not edit by hand. */
export const Move = forwardRef<SVGSVGElement, IconProps>(function Move(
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
      <path d="M12 3.6v16.8M3.6 12h16.8"/><path d="m8.6 7 3.4-3.4L15.4 7M8.6 17l3.4 3.4 3.4-3.4M7 8.6 3.6 12 7 15.4M17 8.6l3.4 3.4-3.4 3.4"/>
    </svg>
  );
});
