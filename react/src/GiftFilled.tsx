import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 礼物（实心） (gift-filled) — generated from icons.json, do not edit by hand. */
export const GiftFilled = forwardRef<SVGSVGElement, IconProps>(function GiftFilled(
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
      <path d="M12 6.8C9.4 6.8 7.4 5.7 7.4 4.1c0-1.3 1.1-2.1 2.3-1.7C11.1 2.9 12 4.7 12 6.8ZM12 6.8c2.6 0 4.6-1.1 4.6-2.7 0-1.3-1.1-2.1-2.3-1.7C12.9 2.9 12 4.7 12 6.8Z"/><path fillRule="evenodd" d="M3.2 6.8h17.6v3.4H20v10H4v-10H3.2Z M11.2 6.8h1.6v13.4h-1.6Z M3.2 9.7h17.6v.9H3.2Z"/>
    </svg>
  );
});
