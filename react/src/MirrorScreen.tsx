import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 镜像投屏 (mirror-screen) — generated from icons.json, do not edit by hand. */
export const MirrorScreen = forwardRef<SVGSVGElement, IconProps>(function MirrorScreen(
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
      <rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="m8 20.5 4-4 4 4Z"/>
    </svg>
  );
});
