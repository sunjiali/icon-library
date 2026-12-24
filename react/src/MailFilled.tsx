import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 邮件（实心） (mail-filled) — generated from icons.json, do not edit by hand. */
export const MailFilled = forwardRef<SVGSVGElement, IconProps>(function MailFilled(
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
      <path fillRule="evenodd" d="M5 6h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M4.2 7.8 12 13.6l7.8-5.8v2.4L12 16 4.2 10.2Z"/>
    </svg>
  );
});
