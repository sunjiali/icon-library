import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 设置（实心） (settings-filled) — generated from icons.json, do not edit by hand. */
export const SettingsFilled = forwardRef<SVGSVGElement, IconProps>(function SettingsFilled(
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
      <path fillRule="evenodd" d="M10.51 5.26L10.47 3.33L13.53 3.33L13.49 5.26L15.71 6.18L17.05 4.79L19.21 6.95L17.82 8.29L18.74 10.51L20.67 10.47L20.67 13.53L18.74 13.49L17.82 15.71L19.21 17.05L17.05 19.21L15.71 17.82L13.49 18.74L13.53 20.67L10.47 20.67L10.51 18.74L8.29 17.82L6.95 19.21L4.79 17.05L6.18 15.71L5.26 13.49L3.33 13.53L3.33 10.47L5.26 10.51L6.18 8.29L4.79 6.95L6.95 4.79L8.29 6.18Z M12 9.3a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Z"/>
    </svg>
  );
});
