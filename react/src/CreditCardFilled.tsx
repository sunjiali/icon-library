import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 银行卡（实心） (credit-card-filled) — generated from icons.json, do not edit by hand. */
export const CreditCardFilled = forwardRef<SVGSVGElement, IconProps>(function CreditCardFilled(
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
      <path fillRule="evenodd" d="M4.8 5.5h14.4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z M2.8 8.7h18.4v1.9H2.8Z M6 12.9h4.2v3H6Z M14 13.7h4v1.3h-4Z"/>
    </svg>
  );
});
