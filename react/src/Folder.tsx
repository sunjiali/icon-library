import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 文件夹 (folder) — generated from icons.json, do not edit by hand. */
export const Folder = forwardRef<SVGSVGElement, IconProps>(function Folder(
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
      <path d="M3.5 6.5h5.6l2 2.5h9.4v9.5h-17Z"/>
    </svg>
  );
});
