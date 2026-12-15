import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 钱包 (wallet) — generated from icons.json, do not edit by hand. */
export const Wallet = forwardRef<SVGSVGElement, IconProps>(function Wallet(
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
      <rect x="3" y="7" width="18" height="12" rx="2.5"/><path d="M3 10.8h18"/><circle cx="16.6" cy="14.8" r="1.1" fill="currentColor" stroke="none"/>
    </svg>
  );
});
