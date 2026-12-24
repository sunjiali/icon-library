#!/usr/bin/env python3
"""Zero-dependency QC: stroke consistency, dark-mode white blocks, id collisions,
bounds, duplicate names, and React component parity. Exit 1 on any failure."""
import json, os, re, sys
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(os.path.join(ROOT, "icons.json"), encoding="utf-8"))
errors, warnings = [], []

names = [i["name"] for i in data["icons"]]
if len(names) != len(set(names)):
    errors.append("duplicate icon names")
cats = {c["id"] for c in data["categories"]}

for icon in data["icons"]:
    name, body = icon["name"], icon["body"]
    filled = icon.get("variant") == "filled"
    if filled != name.endswith("-filled"):
        errors.append(f"{name}: variant/name mismatch (filled variants must be named *-filled)")
    if filled and name[:-len("-filled")] not in names:
        errors.append(f"{name}: filled variant without base icon {name[:-len('-filled')]}")
    if icon["category"] not in cats:
        errors.append(f"{name}: unknown category {icon['category']}")
    # white-block risk: any hard-coded light fill / background rect
    for m in re.finditer(r'fill="([^"]+)"', body):
        if m.group(1).lower() not in ("none", "currentcolor"):
            errors.append(f"{name}: non-transparent fill '{m.group(1)}' (dark-mode white block risk)")
    if re.search(r'<rect[^>]*(width="24"|width="100%")', body):
        errors.append(f"{name}: full-canvas rect (background block)")
    if 'id="' in body:
        errors.append(f"{name}: inline id (collision risk in inline SVG)")
    if re.search(r'stroke="(?!currentColor"|none")[^"]+"', body):
        errors.append(f"{name}: hard-coded stroke color")
    for m in re.finditer(r'stroke-width="([^"]+)"', body):
        if float(m.group(1)) != data["spec"]["strokeWidth"]:
            errors.append(f"{name}: stroke-width {m.group(1)} != spec {data['spec']['strokeWidth']}")
    if "<script" in body or "http" in body:
        errors.append(f"{name}: script or remote reference")
    # standalone SVG file: well-formed, spec attrs
    path = os.path.join(ROOT, "icons", f"{name}.svg")
    if not os.path.exists(path):
        errors.append(f"{name}: missing icons/{name}.svg (run scripts/generate.py)")
        continue
    try:
        root = ET.parse(path).getroot()
    except ET.ParseError as e:
        errors.append(f"{name}: SVG parse error {e}")
        continue
    if root.get("viewBox") != "0 0 24 24":
        errors.append(f"{name}: viewBox {root.get('viewBox')}")
    if root.get("stroke-width") != str(data["spec"]["strokeWidth"]):
        errors.append(f"{name}: root stroke-width {root.get('stroke-width')}")
    want_fill, want_stroke = ("currentColor", "none") if filled else ("none", "currentColor")
    if root.get("fill") != want_fill or root.get("stroke") != want_stroke:
        errors.append(f"{name}: root fill/stroke not {want_fill}/{want_stroke}")
    # rough bounds: all coordinate numbers within [-1, 25]
    nums = [float(x) for x in re.findall(r'-?\d+\.?\d*', re.sub(r'<[^>]+>', ' ', body))]
    if nums and (min(nums) < -1 or max(nums) > 25):
        warnings.append(f"{name}: coordinates out of [-1,25]: {min(nums)}..{max(nums)}")

# React parity: icon count == component count, all exported
react_dir = os.path.join(ROOT, "react", "src")
tsx = sorted(f[:-4] for f in os.listdir(react_dir) if f.endswith(".tsx")) if os.path.isdir(react_dir) else []
if len(tsx) != len(names):
    errors.append(f"React parity: {len(names)} icons vs {len(tsx)} components")
index = open(os.path.join(react_dir, "index.ts"), encoding="utf-8").read() if tsx else ""
for c in tsx:
    if f'export {{ {c} }}' not in index:
        errors.append(f"React parity: {c} not exported from index.ts")

print(f"icons: {len(names)}  react components: {len(tsx)}")
for w in warnings:
    print("WARN ", w)
for e in errors:
    print("ERROR", e)
print("QC PASS" if not errors else f"QC FAIL ({len(errors)} errors)")
sys.exit(1 if errors else 0)
