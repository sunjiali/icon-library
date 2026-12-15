import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 菜单 (menu) — generated from icons.json, do not edit by hand. */
export const Menu = forwardRef<SVGSVGElement, IconProps>(function Menu(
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
      <path d="M4 7h16M4 12h16M4 17h16"/>
    </svg>
  );
});
