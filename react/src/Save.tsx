import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 保存 (save) — generated from icons.json, do not edit by hand. */
export const Save = forwardRef<SVGSVGElement, IconProps>(function Save(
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
      <path d="M5.5 3.8h9.8L19.5 8v12.2h-14Z"/><path d="M8.2 3.8v5h7.4v-5"/><rect x="8.4" y="13.2" width="7.2" height="7" rx="1"/>
    </svg>
  );
});
