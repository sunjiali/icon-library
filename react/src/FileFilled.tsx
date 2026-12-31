import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 文件（实心） (file-filled) — generated from icons.json, do not edit by hand. */
export const FileFilled = forwardRef<SVGSVGElement, IconProps>(function FileFilled(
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
      <path fillRule="evenodd" d="M7 3.5h6.5L19 9v11.5H7Z M13.5 4.6v3.3h3.3Z M9.2 12.4h5.6v1.4H9.2Z M9.2 15.6h5.6v1.4H9.2Z"/>
    </svg>
  );
});
