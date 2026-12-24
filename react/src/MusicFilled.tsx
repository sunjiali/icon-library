import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 音乐（实心） (music-filled) — generated from icons.json, do not edit by hand. */
export const MusicFilled = forwardRef<SVGSVGElement, IconProps>(function MusicFilled(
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
      <path d="M9.6 18.2V5.4L20 3.2v12h-2.2V6L11.8 7.7v10.5Z"/><circle cx="6.9" cy="18.2" r="2.9"/><circle cx="17.1" cy="15.2" r="2.9"/>
    </svg>
  );
});
