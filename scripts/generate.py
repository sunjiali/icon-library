#!/usr/bin/env python3
"""Generate standalone SVGs + React TSX components from icons.json (single source of truth)."""
import json, os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(os.path.join(ROOT, "icons.json"), encoding="utf-8"))
spec = data["spec"]

def pascal(name):
    return "".join(p.capitalize() for p in name.split("-"))

def svg_doc(body, filled=False):
    # Filled (active-state) variants: solid currentColor silhouette, no stroke.
    fill, stroke = ("currentColor", "none") if filled else (spec["fill"], spec["stroke"])
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" '
            f'viewBox="{spec["viewBox"]}" fill="{fill}" stroke="{stroke}" '
            f'stroke-width="{spec["strokeWidth"]}" stroke-linecap="{spec["strokeLinecap"]}" '
            f'stroke-linejoin="{spec["strokeLinejoin"]}">{body}</svg>\n')

# JSX attribute conversion
ATTR = {"stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap",
        "stroke-linejoin": "strokeLinejoin", "fill-rule": "fillRule", "clip-rule": "clipRule"}

def to_jsx(body):
    for k, v in ATTR.items():
        body = body.replace(k + "=", v + "=")
    return body

icons_dir = os.path.join(ROOT, "icons")
react_dir = os.path.join(ROOT, "react", "src")
for d in (icons_dir, react_dir):
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)

exports = []
for icon in data["icons"]:
    name, body = icon["name"], icon["body"]
    filled = icon.get("variant") == "filled"
    comp = pascal(name)
    open(os.path.join(icons_dir, f"{name}.svg"), "w", encoding="utf-8").write(svg_doc(body, filled))
    fill_attr, stroke_attr = ("{color}", '"none"') if filled else ('"none"', "{color}")
    tsx = f'''import {{ forwardRef }} from "react";
import type {{ IconProps }} from "./types.js";

/** {icon["label"]} ({name}) — generated from icons.json, do not edit by hand. */
export const {comp} = forwardRef<SVGSVGElement, IconProps>(function {comp}(
  {{ size = 24, strokeWidth = 1.5, color = "currentColor", className, ...props }},
  ref,
) {{
  return (
    <svg
      ref={{ref}}
      xmlns="http://www.w3.org/2000/svg"
      width={{size}}
      height={{size}}
      viewBox="0 0 24 24"
      fill={fill_attr}
      stroke={stroke_attr}
      strokeWidth={{strokeWidth}}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={{className}}
      {{...props}}
    >
      {to_jsx(body)}
    </svg>
  );
}});
'''
    open(os.path.join(react_dir, f"{comp}.tsx"), "w", encoding="utf-8").write(tsx)
    exports.append(comp)

open(os.path.join(react_dir, "types.ts"), "w", encoding="utf-8").write(
    '''import type { SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  /** Icon size in px (width & height). Default 24. */
  size?: number | string;
  /** Stroke width on the 24 grid. Default 1.5. */
  strokeWidth?: number | string;
  /** Stroke color (fill color for filled variants). Default "currentColor". */
  color?: string;
  className?: string;
}
''')
index = 'export type { IconProps } from "./types.js";\n' + "".join(
    f'export {{ {c} }} from "./{c}.js";\n' for c in exports)
open(os.path.join(react_dir, "index.ts"), "w", encoding="utf-8").write(index)
print(f"generated {len(exports)} SVGs + {len(exports)} React components")
