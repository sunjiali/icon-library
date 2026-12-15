import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 购物车 (cart) — generated from icons.json, do not edit by hand. */
export const Cart = forwardRef<SVGSVGElement, IconProps>(function Cart(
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
      <path d="M3 4h2.4L8 15.8h10.8L20.8 8H6.2"/><circle cx="9.2" cy="20" r="1.4"/><circle cx="17.2" cy="20" r="1.4"/>
    </svg>
  );
});
