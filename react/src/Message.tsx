import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 消息 (message) — generated from icons.json, do not edit by hand. */
export const Message = forwardRef<SVGSVGElement, IconProps>(function Message(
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
      <path d="M4.5 4.5h15v11H10l-5.5 4.2Z"/>
    </svg>
  );
});
