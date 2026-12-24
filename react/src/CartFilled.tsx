import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 购物车（实心） (cart-filled) — generated from icons.json, do not edit by hand. */
export const CartFilled = forwardRef<SVGSVGElement, IconProps>(function CartFilled(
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
      <path fillRule="evenodd" d="M3 3.8h2.6l.7 2.2H21l-1.9 9.2a1.8 1.8 0 0 1-1.8 1.4H9.6a1.8 1.8 0 0 1-1.7-1.4L5.4 6H3Z M10.3 8.6h1.5v5.6h-1.5Z M13.3 8.6h1.5v5.6h-1.5Z M16.3 8.6h1.5v5.6h-1.5Z"/><circle cx="9.4" cy="20.3" r="1.9"/><circle cx="17.4" cy="20.3" r="1.9"/>
    </svg>
  );
});
