import { forwardRef } from "react";
import type { IconProps } from "./types.js";

/** 锁定（实心） (lock-filled) — generated from icons.json, do not edit by hand. */
export const LockFilled = forwardRef<SVGSVGElement, IconProps>(function LockFilled(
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
      <path d="M8.6 11.4V8.2a3.4 3.4 0 0 1 6.8 0v3.2h-2.2V8.2a1.2 1.2 0 0 0-2.4 0v3.2Z"/><path fillRule="evenodd" d="M7.5 11h9a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2Z M12 13.9a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z M11.3 15.9h1.4v2.3h-1.4Z"/>
    </svg>
  );
});
