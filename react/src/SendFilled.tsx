import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 发送（实心） (send-filled) — generated from icons.json, do not edit by hand. */
export const SendFilled = forwardRef<SVGSVGElement, IconProps>(function SendFilled(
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
      fill={color}
      stroke="none"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path fillRule="evenodd" d="M20.5 3.5 14.2 20.5l-3.4-7.3-7.3-3.4Z M19.7 4.3 11.5 12.5l1 1 8.2-8.2Z"/>
    </svg>
  );
});
