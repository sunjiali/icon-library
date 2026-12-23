import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 礼物 (gift) — generated from icons.json, do not edit by hand. */
export const Gift = forwardRef<SVGSVGElement, IconProps>(function Gift(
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
      <rect x="4" y="10.2" width="16" height="10" rx="1"/><rect x="3.2" y="6.8" width="17.6" height="3.4" rx="1"/><path d="M12 6.8v13.4"/><path d="M12 6.8C9.4 6.8 7.4 5.7 7.4 4.1c0-1.3 1.1-2.1 2.3-1.7C11.1 2.9 12 4.7 12 6.8ZM12 6.8c2.6 0 4.6-1.1 4.6-2.7 0-1.3-1.1-2.1-2.3-1.7C12.9 2.9 12 4.7 12 6.8Z"/>
    </svg>
  );
});
