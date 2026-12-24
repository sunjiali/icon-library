import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 文件夹（实心） (folder-filled) — generated from icons.json, do not edit by hand. */
export const FolderFilled = forwardRef<SVGSVGElement, IconProps>(function FolderFilled(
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
      <path fillRule="evenodd" d="M4.8 4.5h4.6l2.2 2.6h7.6a1.3 1.3 0 0 1 1.3 1.3v9.3a1.3 1.3 0 0 1-1.3 1.3H4.8a1.3 1.3 0 0 1-1.3-1.3V5.8a1.3 1.3 0 0 1 1.3-1.3Z M3.5 10.4h17v1.3h-17Z"/>
    </svg>
  );
});
