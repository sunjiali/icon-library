import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 票券 (ticket) — generated from icons.json, do not edit by hand. */
export const Ticket = forwardRef<SVGSVGElement, IconProps>(function Ticket(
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
      <path d="M3.8 7.8h16.4v2.4a1.8 1.8 0 0 0 0 3.6v2.4H3.8v-2.4a1.8 1.8 0 0 0 0-3.6Z"/><path d="M15.8 9.6v1.4M15.8 13v1.4"/>
    </svg>
  );
});
