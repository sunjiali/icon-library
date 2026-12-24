const state = { icons: [], cat: "all", q: "", size: 28, stroke: 1.5 };
const grid = document.getElementById("grid");
const pascal = n => n.split("-").map(p => p[0].toUpperCase() + p.slice(1)).join("");
const svgCode = (icon, size = 24, stroke = 1.5) => {
  const filled = icon.variant === "filled";
  const paint = filled
    ? `fill="currentColor" stroke="none"`
    : `fill="none" stroke="currentColor" stroke-width="${stroke}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" ${paint} stroke-linecap="round" stroke-linejoin="round">${icon.body}</svg>`;
};

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1600);
}
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch { toast("复制失败，请手动复制"); }
}

function render() {
  const q = state.q.trim().toLowerCase();
  const list = state.icons.filter(i =>
    (state.cat === "all" || i.category === state.cat) &&
    (!q || i.name.includes(q) || i.label.includes(q) || i.tags.some(t => t.toLowerCase().includes(q))));
  document.getElementById("empty").hidden = list.length > 0;
  grid.innerHTML = list.map(i => `
    <div class="card" data-name="${i.name}" title="点击复制 SVG">
      <div class="icon">${svgCode(i, state.size, state.stroke)}</div>
      <div class="name">${i.name}</div>
      <div class="label">${i.label}</div>
      <div class="actions">
        <button data-act="svg">SVG</button>
        <button data-act="import">React 用法</button>
        <button data-act="source">组件源码</button>
        <button data-act="download">下载</button>
      </div>
    </div>`).join("");
}

grid.addEventListener("click", async e => {
  const card = e.target.closest(".card"); if (!card) return;
  const icon = state.icons.find(i => i.name === card.dataset.name);
  const act = e.target.dataset.act || "svg";
  if (act === "svg") copy(svgCode(icon), `已复制 ${icon.name} SVG`);
  else if (act === "import") {
    const c = pascal(icon.name);
    const props = icon.variant === "filled" ? "size={24}" : "size={24} strokeWidth={1.5}";
    copy(`import { ${c} } from "inkline-icons";\n\n<${c} ${props} />`, `已复制 ${c} 用法`);
  } else if (act === "source") {
    const src = await (await fetch(`react/src/${pascal(icon.name)}.tsx`)).text();
    copy(src, `已复制 ${pascal(icon.name)} 组件源码`);
  } else if (act === "download") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([svgCode(icon)], { type: "image/svg+xml" }));
    a.download = `${icon.name}.svg`; a.click(); URL.revokeObjectURL(a.href);
  }
});

fetch("icons.json").then(r => r.json()).then(data => {
  state.icons = data.icons;
  document.getElementById("count").textContent = `${data.icons.length} 个图标 · v${data.version}`;
  const cats = document.getElementById("cats");
  cats.innerHTML = `<button data-cat="all" class="active">全部</button>` +
    data.categories.map(c => `<button data-cat="${c.id}">${c.label}</button>`).join("");
  cats.addEventListener("click", e => {
    if (!e.target.dataset.cat) return;
    state.cat = e.target.dataset.cat;
    cats.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === e.target));
    render();
  });
  render();
});

document.getElementById("search").addEventListener("input", e => { state.q = e.target.value; render(); });
document.getElementById("size").addEventListener("input", e => {
  state.size = +e.target.value;
  document.documentElement.style.setProperty("--icon-size", state.size + "px");
  document.getElementById("sizeVal").textContent = state.size + "px"; render();
});
document.getElementById("stroke").addEventListener("input", e => {
  state.stroke = +e.target.value;
  document.getElementById("strokeVal").textContent = state.stroke; render();
});
document.getElementById("theme").addEventListener("click", e => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  e.target.textContent = dark ? "浅色模式" : "深色模式";
});
document.getElementById("squint").addEventListener("click", e => {
  const on = document.body.classList.toggle("squint");
  e.target.setAttribute("aria-pressed", on);
});
