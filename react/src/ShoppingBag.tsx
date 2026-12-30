import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 购物袋 (shopping-bag) — generated from icons.json, do not edit by hand. */
export const ShoppingBag = forwardRef<SVGSVGElement, IconProps>(function ShoppingBag(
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
      <path d="M5.8 8.2h12.4l-.9 11.3a1.8 1.8 0 0 1-1.8 1.6h-7a1.8 1.8 0 0 1-1.8-1.6Z"/><path d="M9 10.5V6.8a3 3 0 0 1 6 0v3.7"/>
    </svg>
  );
});
