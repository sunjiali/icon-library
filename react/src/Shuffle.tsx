import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 随机播放 (shuffle) — generated from icons.json, do not edit by hand. */
export const Shuffle = forwardRef<SVGSVGElement, IconProps>(function Shuffle(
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
      <path d="M3.5 6.5h3.2c4.6 0 5.7 11 10.3 11h3.5"/><path d="m17.6 14.8 2.9 2.7-2.9 2.7"/><path d="M3.5 17.5h3.2c1.9 0 3.1-1.9 4.3-4.2"/><path d="m13.3 10.4c1.1-2.1 2.2-3.9 3.7-3.9h3.5"/><path d="m17.6 3.8 2.9 2.7-2.9 2.7"/>
    </svg>
  );
});
