import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 公文包 (briefcase) — generated from icons.json, do not edit by hand. */
export const Briefcase = forwardRef<SVGSVGElement, IconProps>(function Briefcase(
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
      <rect x="3" y="8" width="18" height="11.5" rx="2"/><path d="M9 8V6.2A2.2 2.2 0 0 1 11.2 4h1.6A2.2 2.2 0 0 1 15 6.2V8"/><path d="M3 13h7.2M13.8 13H21"/><rect x="10.2" y="11.8" width="3.6" height="2.6" rx="0.7"/>
    </svg>
  );
});
