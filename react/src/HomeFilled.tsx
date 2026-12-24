import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 主页（实心） (home-filled) — generated from icons.json, do not edit by hand. */
export const HomeFilled = forwardRef<SVGSVGElement, IconProps>(function HomeFilled(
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
      <path fillRule="evenodd" d="M12 3.4 21 11h-2.7v9.4H5.7V11H3Z M10 20.4v-5.6h4v5.6Z"/>
    </svg>
  );
});
