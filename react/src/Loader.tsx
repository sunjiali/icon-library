import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 加载中 (loader) — generated from icons.json, do not edit by hand. */
export const Loader = forwardRef<SVGSVGElement, IconProps>(function Loader(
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
      <path d="M12 3.8V7M17.8 6.2l-2.3 2.3M20.2 12H17M17.8 17.8l-2.3-2.3M12 20.2V17M6.2 17.8l2.3-2.3M3.8 12H7M6.2 6.2l2.3 2.3"/>
    </svg>
  );
});
