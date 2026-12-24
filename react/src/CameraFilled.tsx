import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 相机（实心） (camera-filled) — generated from icons.json, do not edit by hand. */
export const CameraFilled = forwardRef<SVGSVGElement, IconProps>(function CameraFilled(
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
      <path fillRule="evenodd" d="M8.2 7.5 9.7 4.6h4.6L15.8 7.5H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z M12 10.2a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Z"/><circle cx="12" cy="13.8" r="1.5"/>
    </svg>
  );
});
