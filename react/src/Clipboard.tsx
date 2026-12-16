import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 剪贴板 (clipboard) — generated from icons.json, do not edit by hand. */
export const Clipboard = forwardRef<SVGSVGElement, IconProps>(function Clipboard(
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
      <rect x="6" y="4.8" width="12" height="15.7" rx="2"/><rect x="9.3" y="2.8" width="5.4" height="3.6" rx="1.2"/><path d="m9.6 12.6 1.8 1.8 3.2-3.6"/><path d="M9.5 17.8h5"/>
    </svg>
  );
});
