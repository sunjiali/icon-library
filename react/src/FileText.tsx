import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 文本文件 (file-text) — generated from icons.json, do not edit by hand. */
export const FileText = forwardRef<SVGSVGElement, IconProps>(function FileText(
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
      <path d="M7 3.5h6.5L19 9v11.5H7Z"/><path d="M13.5 3.5V9H19"/><path d="M10 13h6M10 16.5h6"/>
    </svg>
  );
});
