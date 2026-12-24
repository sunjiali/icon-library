import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 图片（实心） (image-filled) — generated from icons.json, do not edit by hand. */
export const ImageFilled = forwardRef<SVGSVGElement, IconProps>(function ImageFilled(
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
      <path fillRule="evenodd" d="M5.5 5h13a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M8.6 8.3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z M5 17.5 9.4 13.2l3.2 3.1 2.8-2.7 3.6 3.5v.4Z"/>
    </svg>
  );
});
