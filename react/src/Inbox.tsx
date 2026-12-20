import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 收件箱 (inbox) — generated from icons.json, do not edit by hand. */
export const Inbox = forwardRef<SVGSVGElement, IconProps>(function Inbox(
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
      <path d="M4 13.8 6.2 5.2h11.6L20 13.8V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M4 13.8h5l1.2 2h3.6l1.2-2h5"/>
    </svg>
  );
});
