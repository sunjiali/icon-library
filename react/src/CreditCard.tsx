import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 银行卡 (credit-card) — generated from icons.json, do not edit by hand. */
export const CreditCard = forwardRef<SVGSVGElement, IconProps>(function CreditCard(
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
      <rect x="2.8" y="5.5" width="18.4" height="13" rx="2"/><path d="M2.8 9.8h18.4"/><rect x="6" y="13.2" width="4.2" height="3" rx="0.8"/><path d="M14 14.7h4"/>
    </svg>
  );
});
