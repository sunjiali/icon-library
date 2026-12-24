import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 安全（实心） (shield-filled) — generated from icons.json, do not edit by hand. */
export const ShieldFilled = forwardRef<SVGSVGElement, IconProps>(function ShieldFilled(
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
      <path fillRule="evenodd" d="M12 3.2 19 5.8v5.4c0 4.8-2.9 8.2-7 9.8-4.1-1.6-7-5-7-9.8V5.8Z M15.9 9.3 11 14.2l-2.8-2.8-1.3 1.3 4.1 4.1 6.2-6.2Z"/>
    </svg>
  );
});
