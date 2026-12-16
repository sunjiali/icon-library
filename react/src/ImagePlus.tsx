import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 添加图片 (image-plus) — generated from icons.json, do not edit by hand. */
export const ImagePlus = forwardRef<SVGSVGElement, IconProps>(function ImagePlus(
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
      <rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m4.5 17.5 4.8-4.6 3.4 3.3 3-2.9 4.3 4.2"/><path d="M16.8 7.2v4M14.8 9.2h4"/>
    </svg>
  );
});
