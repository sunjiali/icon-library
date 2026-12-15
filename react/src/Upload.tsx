import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 上传 (upload) — generated from icons.json, do not edit by hand. */
export const Upload = forwardRef<SVGSVGElement, IconProps>(function Upload(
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
      <path d="M12 14.5V4M6.8 9.2 12 4l5.2 5.2M4.5 20h15"/>
    </svg>
  );
});
