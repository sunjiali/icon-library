import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 定位（实心） (map-pin-filled) — generated from icons.json, do not edit by hand. */
export const MapPinFilled = forwardRef<SVGSVGElement, IconProps>(function MapPinFilled(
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
      <path fillRule="evenodd" d="M12 21s-6.4-5.4-6.4-10.8a6.4 6.4 0 0 1 12.8 0C18.4 15.6 12 21 12 21Z M12 7.6a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2Z"/>
    </svg>
  );
});
