# Icon Library

原创 SVG 图标库 + React 组件库。站点：https://sunjiali.github.io/icon-library/

132 个图标（v2.0.0），全部原创手写路径，不搬运任何现有图标库的路径数据。
其中 112 个描边版 + 20 个实心激活态变体（`*-filled`，与描边版配对用于选中态）。

## 绘制规范

借鉴 [Icon Design skill](https://github.com/Jaksenc/icon-design)（MIT）的几何与质检方法：

- 24×24 viewBox，描边 1.5（16px 小尺寸场景等效更细的克制描边）
- `fill="none"` + `stroke="currentColor"`，圆角端点与连接（round cap/join）
- 内部挖空保持透明，杜绝深色模式白块；不写死颜色、不带 inline id
- 实心变体（`variant: "filled"`）：`fill="currentColor"` 剪影 + evenodd 透明挖空，
  外轮廓与描边版外缘对齐，选中/未选中切换不跳动；`color` prop 控制填充色
- 0°/45°/90° 克制几何，光学重心居中，实心小圆点用 `fill="currentColor"`
- 上线前跑零依赖质检 `scripts/check.py`：描边一致性、白块、ID 冲突、React 组件数一致性
- 站点带眯眼模糊开关，检查小尺寸下光学重量是否均匀

## React 用法

包名 `inkline-icons`（已做到可发布状态，npm 发布待维护者账号操作）。
发布前可从 GitHub 安装或直接复制站点上的组件源码。

```tsx
import { Home, HomeFilled, Search } from "inkline-icons";

export function Toolbar({ active }: { active: boolean }) {
  return (
    <nav>
      {active ? <HomeFilled size={24} /> : <Home size={24} strokeWidth={1.5} />}
      <Search size={20} color="#2563eb" className="icon" />
    </nav>
  );
}
```

Props：`size`（默认 24）、`strokeWidth`（默认 1.5）、`color`（默认 `currentColor`）、
`className`，其余 SVG 属性透传；组件为 `forwardRef`，零运行时依赖，react 为 peerDependency。
构建产物 ESM + CJS + TypeScript 类型（`dist/`）。

## SVG 用法

站点点击卡片复制 SVG 代码，或下载 `icons/<name>.svg` 单文件。

## 开发与迭代

唯一数据源是 `icons.json`（name / label / category / tags / body 内层路径）。

```sh
# 1. 在 icons.json 里新增或修改图标
python3 scripts/generate.py   # 生成 icons/*.svg 与 react/src/*.tsx
python3 scripts/check.py      # 质检，必须 PASS
npm run build                 # 构建 dist（ESM+CJS+types）
```

后续批次与功能项见 [BACKLOG.md](BACKLOG.md)，版本记录见 [CHANGELOG.md](CHANGELOG.md)。

## License

MIT
