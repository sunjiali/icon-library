import type { SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  /** Icon size in px (width & height). Default 24. */
  size?: number | string;
  /** Stroke width on the 24 grid. Default 1.5. */
  strokeWidth?: number | string;
  /** Stroke color (fill color for filled variants). Default "currentColor". */
  color?: string;
  className?: string;
}
