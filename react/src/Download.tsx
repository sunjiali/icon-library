import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 下载 (download) — generated from icons.json, do not edit by hand. */
export const Download = forwardRef<SVGSVGElement, IconProps>(function Download(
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
      <path d="M12 4v10.5M6.8 9.8 12 15l5.2-5.2M4.5 20h15"/>
    </svg>
  );
});
