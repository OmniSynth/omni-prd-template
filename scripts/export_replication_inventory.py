#!/usr/bin/env python3
"""从现有前后端代码 + 线上证据快照，生成「原生复刻」清单。

只读脚本：不修改业务代码，不联网，不写数据库。
代码源仓库：默认取项目同级目录（可用 OMNI_SYNTH_STUDIO_ROOT 覆盖）
文档输出目录：本项目 docs/replication/generated/

源仓库内部目录名由结构探测得出（前端子仓 / 后端子仓），
清单中一律以中性展示名（omni-synth-frontend / omni-synth-server）呈现。

证据来源：
  - docs/replication/evidence/menu.json        线上登录后 /auth/listLoginAdminAccess 快照
  - docs/replication/evidence/live-fields.json 线上列表接口字段结构抽样（仅字段名，无业务数据）
  - <frontend>/admin/config/router.config.js
  - <frontend>/admin/src/services/*.js
  - <frontend>/admin/src/pages/**/index.jsx
  - <server>/**/controller/**/*.java
"""

from __future__ import annotations

import json
import os
import re
from collections import defaultdict
from pathlib import Path

TARGET_ROOT = Path(__file__).resolve().parents[1]
# 被复刻的源仓库：默认取项目同级目录，可用环境变量覆盖
SOURCE_ROOT = Path(
    os.environ.get("OMNI_SYNTH_STUDIO_ROOT", TARGET_ROOT.parent / "omni-synth-studio")
).expanduser()
ROOT = SOURCE_ROOT  # 所有被读取的源码都来自源仓库根
DOCS = TARGET_ROOT / "docs" / "replication"
GEN = DOCS / "generated"
EVIDENCE = DOCS / "evidence"

# 清单中的中性展示名（与源仓库真实目录名解耦）
FRONTEND_LABEL = "omni-synth-frontend"
SERVER_LABEL = "omni-synth-server"


def detect_frontend_dir(root: Path) -> Path:
    """按结构探测前端子仓库：含 admin/ 且内部有 config/router.config.js。"""
    candidates = sorted(
        (d for d in root.glob("*") if (d / "admin" / "config" / "router.config.js").exists()),
        key=lambda p: len(p.name),
    )
    if candidates:
        return candidates[0]
    # 兜底：源仓库根本身就是前端仓
    if (root / "config" / "router.config.js").exists():
        return root
    raise SystemExit(f"未在 {root} 下探测到前端子仓库（含 admin/config/router.config.js）")


def detect_server_dir(root: Path) -> Path:
    """按结构探测后端子仓库：含 controller 目录（Java 控制器）。"""
    for d in sorted(root.glob("*")):
        if not d.is_dir():
            continue
        if any(d.glob("**/controller/**/*.java")):
            return d
    raise SystemExit(f"未在 {root} 下探测到后端子仓库（含 controller/**/*.java）")


FRONTEND_DIR = detect_frontend_dir(ROOT)
SERVER_DIR = detect_server_dir(ROOT)
ADMIN = FRONTEND_DIR / "admin"
SERVER = SERVER_DIR


def display_path(path: Path) -> str:
    """把源仓库内路径转为清单中的中性展示路径。"""
    rel = path.relative_to(ROOT)
    parts = list(rel.parts)
    if parts and parts[0] == FRONTEND_DIR.name:
        parts[0] = FRONTEND_LABEL
    elif parts and parts[0] == SERVER_DIR.name:
        parts[0] = SERVER_LABEL
    return str(Path(*parts))


def read_json(path: Path, default):
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(name: str, data):
    (GEN / name).write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )


def write_text(name: str, text: str):
    (GEN / name).write_text(text, encoding="utf-8")


# ---------------------------------------------------------------- routes
def parse_routes():
    text = (ADMIN / "config" / "router.config.js").read_text(encoding="utf-8")
    routes = []
    for m in re.finditer(r"\{([^{}]*?)\}", text, re.S):
        body = m.group(1)
        pm = re.search(r"path:\s*'([^']+)'", body)
        if not pm:
            continue
        cm = re.search(r"component:\s*'([^']+)'", body)
        nm = re.search(r"name:\s*'([^']*)'", body)
        routes.append(
            {
                "path": pm.group(1),
                "name": nm.group(1) if nm else "",
                "component": cm.group(1) if cm else "",
            }
        )
    # 去重，保留最后一条（与 umi 后者覆盖前者的行为近似）
    uniq = {}
    for r in routes:
        uniq[r["path"]] = r
    return list(uniq.values())


# ---------------------------------------------------------------- services
def parse_services():
    items = []
    for path in sorted((ADMIN / "src" / "services").glob("*.js")):
        text = path.read_text(encoding="utf-8")
        pattern = re.compile(
            r"export\s+async\s+function\s+(\w+)\s*\(([^)]*)\)\s*\{\s*"
            r"return\s+request\(\s*(['\"])([^'\"]+)\3\s*,\s*\{([^}]*)\}",
            re.S,
        )
        for m in pattern.finditer(text):
            opts = m.group(5)
            method = "POST" if re.search(r"method:\s*['\"]post['\"]", opts) else "GET"
            items.append(
                {
                    "fn": m.group(1),
                    "args": m.group(2).strip(),
                    "method": method,
                    "endpoint": m.group(4),
                    "file": display_path(path),
                }
            )
    return items


# ---------------------------------------------------------------- pages
COLUMN_RE = re.compile(
    r"title:\s*(['\"])(.*?)\1[\s\S]{0,320}?dataIndex:\s*(['\"])(.*?)\3"
)
REVERSE_COLUMN_RE = re.compile(
    r"dataIndex:\s*(['\"])(.*?)\1[\s\S]{0,160}?title:\s*(['\"])(.*?)\3"
)


def page_dir_from_component(component: str) -> Path | None:
    if not component:
        return None
    rel = component[2:] if component.startswith("./") else component
    if rel.startswith("../"):
        return None
    # 组件路径如 ./OrderModule/OrderList/components/X -> 取 pages/OrderModule/OrderList
    parts = Path(rel).parts
    base = ADMIN / "src" / "pages"
    candidate = base.joinpath(*parts)
    while candidate != base and candidate.exists():
        if (candidate / "index.jsx").exists():
            return candidate
        candidate = candidate.parent
    # 目录不存在时也返回按路径推导的候选（便于发现映射问题）
    if (base.joinpath(*parts) / "index.jsx").exists():
        return base.joinpath(*parts)
    return None


def parse_pages(services):
    pages = []
    for index_file in sorted((ADMIN / "src" / "pages").glob("**/index.jsx")):
        rel_file = display_path(index_file)
        text = index_file.read_text(encoding="utf-8")
        cols = []
        seen = set()
        for m in COLUMN_RE.finditer(text):
            title, key = m.group(2).strip(), m.group(4).strip()
            if key and key not in seen:
                seen.add(key)
                cols.append({"title": title, "dataIndex": key})
        for m in REVERSE_COLUMN_RE.finditer(text):
            key, title = m.group(2).strip(), m.group(4).strip()
            if key and key not in seen:
                seen.add(key)
                cols.append({"title": title, "dataIndex": key})
        pft = re.findall(r"pageFieldType:\s*['\"]([^'\"]+)['\"]", text)
        used = []
        for svc in services:
            if re.search(r"\b" + re.escape(svc["fn"]) + r"\b", text):
                used.append(
                    {"fn": svc["fn"], "method": svc["method"], "endpoint": svc["endpoint"]}
                )
        pages.append(
            {
                "dir": display_path(index_file.parent),
                "file": rel_file,
                "columns": cols,
                "pageFieldTypes": sorted(set(pft)),
                "apis": used,
            }
        )
    return pages


# ---------------------------------------------------------------- backend
def parse_controllers():
    out = []
    for path in sorted(SERVER.glob("**/src/main/java/**/controller/**/*.java")):
        if "/target/" in str(path):
            continue
        text = path.read_text(encoding="utf-8")
        class_map = re.search(r'@RequestMapping\s*\(\s*"([^"]+)"', text)
        base = class_map.group(1) if class_map else ""
        # 后端类级 @RequestMapping 带服务前缀，前端 services 里的路径不含它
        base = re.sub(r"^/xiaoke/project/template", "", base)
        for m in re.finditer(
            r"@(Get|Post)Mapping\s*\(\s*\"?([^\")]*)\"?\s*\)\s*"
            r"(?:@[^@]*?\n\s*)*public\s+([^{\n]+?)\s+(\w+)\s*\(([^)]*)\)",
            text,
            re.S,
        ):
            verb, sub, ret, method_name, params = m.groups()
            endpoint = (base.rstrip("/") + "/" + sub.lstrip("/")).replace("//", "/")
            types = sorted(
                set(
                    re.findall(
                        r"\b([A-Z]\w*(?:Request|Response|VO|DTO|Info))\b", ret + " " + params
                    )
                )
            )
            out.append(
                {
                    "endpoint": endpoint,
                    "http": verb.upper(),
                    "class": path.stem,
                    "method": method_name,
                    "types": types,
                    "file": display_path(path),
                }
            )
    return out


# ---------------------------------------------------------------- miniprogram
MP = FRONTEND_DIR / "miniprogram" / "src"


def parse_miniprogram_nav():
    text = re.sub(r"//[^\n]*", "", (MP / "app.config.js").read_text(encoding="utf-8"))
    m = re.search(r"pages:\s*\[(.*?)\]", text, re.S)
    main_pages = re.findall(r"['\"]([^'\"]+)['\"]", m.group(1)) if m else []
    tab_pages = {}
    for m in re.finditer(r"\{\s*pagePath:\s*['\"]([^'\"]+)['\"][^{}]*\}", text, re.S):
        block = m.group(0)
        pm = re.search(r"pagePath:\s*['\"]([^'\"]+)['\"]", block)
        tm = re.search(r"text:\s*['\"]([^'\"]+)['\"]", block)
        if pm:
            tab_pages[pm.group(1)] = tm.group(1) if tm else ""
    packages = []
    for root, block in re.findall(
        r"\{\s*root:\s*['\"]([^'\"]+)['\"]\s*,\s*pages:\s*\[(.*?)\]\s*,?\s*\}", text, re.S
    ):
        for rel in re.findall(r"['\"]([^'\"]+)['\"]", block):
            packages.append({"package": root, "path": f"{root}/{rel}"})
    all_paths = list(dict.fromkeys(main_pages + [p["path"] for p in packages]))
    return all_paths, tab_pages, packages


def parse_miniprogram_services():
    items = []
    for path in sorted((MP / "server").glob("**/*.js")):
        text = path.read_text(encoding="utf-8")
        pattern = re.compile(
            r"export\s+function\s+(\w+)\s*\(([^)]*)\)\s*\{\s*"
            r"return\s+http(Get|Post)\s*\(\s*\{\s*url:\s*['\"]([^'\"]+)['\"]",
            re.S,
        )
        for m in pattern.finditer(text):
            items.append(
                {
                    "fn": m.group(1),
                    "args": m.group(2).strip(),
                    "method": "POST" if m.group(3).lower() == "post" else "GET",
                    "endpoint": m.group(4),
                    "file": display_path(path),
                }
            )
    return items


FIELD_OBJ_RE = re.compile(
    r"\b(?:item|record|detail|data|info|user|userInfo|val|value|formData|params|"
    r"goods|campus|res|filter|appliedFilter|selectedGoods|selectedGoodsList|"
    r"cover|category|list|page|payload|renderList)\.([A-Za-z_]\w*)"
)
FIELD_JS_PROPS = {
    "length", "map", "forEach", "filter", "find", "indexOf", "split", "join", "trim",
    "toString", "includes", "replace", "slice", "push", "pop", "constructor", "name",
    "keys", "values", "entries", "then", "catch", "finally",
    "selectComponent", "reduce", "scss", "detail", "target", "currentTarget",
}
CN_TEXT_RE = re.compile(r">\s*([^<>{}]*[\u4e00-\u9fa5][^<>{}]*)\s*<")
PLACEHOLDER_RE = re.compile(r"placeholder=[\"']([^\"']+)[\"']")


def parse_miniprogram_pages(all_paths, tab_pages, services):
    out = []
    for full_path in all_paths:
        page_dir = MP / Path(full_path).parent
        jsx_files = sorted(page_dir.glob("*.jsx")) + sorted(page_dir.glob("components/**/*.jsx"))
        text = "\n".join(p.read_text(encoding="utf-8") for p in jsx_files if p.exists())
        cfg = page_dir / "index.config.js"
        title = ""
        if cfg.exists():
            t = re.sub(r"//[^\n]*", "", cfg.read_text(encoding="utf-8"))
            tm = re.search(r"navigationBarTitleText:\s*['\"]([^'\"]*)['\"]", t)
            title = tm.group(1) if tm else ""
        fields = sorted(
            {f for f in FIELD_OBJ_RE.findall(text) if f not in FIELD_JS_PROPS}
        )
        labels = []
        for m in CN_TEXT_RE.finditer(text):
            label = m.group(1).strip()
            if label and label not in labels:
                labels.append(label)
        for m in PLACEHOLDER_RE.finditer(text):
            if m.group(1) not in labels:
                labels.append(m.group(1))
        apis = []
        for svc in services:
            if re.search(r"\b" + re.escape(svc["fn"]) + r"\b", text):
                apis.append(
                    {
                        "fn": svc["fn"],
                        "method": svc["method"],
                        "endpoint": svc["endpoint"],
                    }
                )
        out.append(
            {
                "path": full_path,
                "title": title,
                "isTab": full_path in tab_pages,
                "dir": display_path(page_dir),
                "files": [display_path(p) for p in jsx_files],
                "fields": fields,
                "labels": labels[:60],
                "apis": apis,
            }
        )
    return out


# ---------------------------------------------------------------- assemble
def main():
    GEN.mkdir(parents=True, exist_ok=True)
    menu_snapshot = read_json(EVIDENCE / "menu.json", {})
    live_fields = read_json(EVIDENCE / "live-fields.json", {})

    routes = parse_routes()
    services = parse_services()
    pages = parse_pages(services)
    controllers = parse_controllers()

    mp_paths, mp_tabs, mp_packages = parse_miniprogram_nav()
    mp_services = parse_miniprogram_services()
    mp_pages = parse_miniprogram_pages(mp_paths, mp_tabs, mp_services)

    pages_by_dir = {p["dir"]: p for p in pages}
    routes_by_path = {r["path"]: r for r in routes}
    controllers_by_endpoint = defaultdict(list)
    for c in controllers:
        controllers_by_endpoint[c["endpoint"].lower()].append(c)

    route_items = []
    for r in routes:
        pdir = page_dir_from_component(r["component"])
        page = pages_by_dir.get(display_path(pdir)) if pdir else None
        apis = []
        for api in (page or {}).get("apis", []):
            matched = controllers_by_endpoint.get(api["endpoint"].lower(), [])
            apis.append(
                {
                    **api,
                    "backend": [
                        {
                            "class": c["class"],
                            "method": c["method"],
                            "types": c["types"],
                            "file": c["file"],
                        }
                        for c in matched
                    ],
                    "liveFields": live_fields.get(api["endpoint"], {}).get("lists")
                    or live_fields.get(api["endpoint"], {}).get("contentItemKeys"),
                }
            )
        route_items.append(
            {
                **r,
                "pageDir": display_path(pdir) if pdir else "",
                "columns": (page or {}).get("columns", []),
                "pageFieldTypes": (page or {}).get("pageFieldTypes", []),
                "apis": apis,
            }
        )

    write_json("routes.json", route_items)
    write_json("services.json", services)
    write_json("pages.json", pages)
    write_json("backend-controllers.json", controllers)

    # ---------------- markdown: module & menu
    content = menu_snapshot.get("content", {})
    access = content.get("accessList", [])

    def leaf_ids(items):
        n = 0
        for it in items:
            sub = it.get("subAccessList") or []
            n += leaf_ids(sub) if sub else 1
        return n

    lines = [
        "# 功能模块与菜单（线上实测）",
        "",
        "> 证据：`evidence/menu.json`，2026-11-24 使用管理员账号登录后调用",
        "> `GET /auth/listLoginAdminAccess` 的只读快照。本文只整理真实存在的菜单、字段与代码映射，不设计新原型。",
        "",
        "## 一、顶层模块",
        "",
        "| 模块 | accessId | weight | icon | 页面数 | 路由数 |",
        "|---|---:|---:|---|---:|---:|",
    ]
    for top in access:
        leaves = leaf_ids(top.get("subAccessList") or [])
        paths = []

        def collect(items):
            for it in items:
                sub = it.get("subAccessList") or []
                if sub:
                    collect(sub)
                elif it.get("accessUrl"):
                    paths.append(it["accessUrl"])

        collect(top.get("subAccessList") or [])
        registered = sum(1 for p in paths if p in routes_by_path)
        lines.append(
            f"| {top.get('accessName','')} | {top.get('id','')} | {top.get('weight','')} "
            f"| {top.get('accessIcon','')} | {leaves} | {registered}/{len(paths)} |"
        )

    lines += ["", "## 二、完整菜单树", ""]

    def walk(items, depth=0, trail=""):
        for it in items:
            name = it.get("accessName", "")
            url = it.get("accessUrl", "")
            prefix = "  " * depth + "- "
            if url:
                route = routes_by_path.get(url, {})
                component = route.get("component", "")
                pft = ""
                for ri in route_items:
                    if ri["path"] == url:
                        pft = ", ".join(ri["pageFieldTypes"])
                        break
                lines.append(
                    f"{prefix}**{name}** — `{url}` · id={it.get('id')} · weight={it.get('weight')} "
                    f"· component=`{component}`" + (f" · pageFieldType=`{pft}`" if pft else "")
                )
            else:
                lines.append(
                    f"{prefix}**{name}** · id={it.get('id')} · weight={it.get('weight')} "
                    f"· icon={it.get('accessIcon','')}"
                )
            sub = it.get("subAccessList") or []
            if sub:
                walk(sub, depth + 1, trail + "/" + name)

    walk(access)
    lines += [
        "",
        "## 三、按钮权限（buttonList）",
        "",
        "| code | name | desc |",
        "|---|---|---|",
    ]
    for b in content.get("buttonList", []):
        lines.append(f"| `{b.get('code','')}` | {b.get('name','')} | {b.get('desc','')} |")

    lines += [
        "",
        "## 四、角色身份（roleIdentityList）",
        "",
        ", ".join(f"`{x}`" for x in content.get("roleIdentityList", [])),
        "",
        "## 五、布局与列偏好（沿用现有系统）",
        "",
        "- 菜单来源：`tb_auth_access`，登录后由 `/auth/listLoginAdminAccess` 按角色过滤；",
        "  前端路由仍在 `omni-synth-frontend/admin/config/router.config.js` 静态注册，`access_url` 必须与路由 `path` 一致。",
        "- 菜单位置/折叠：`localStorage` 键 `omni-synth-admin-nav-layout`，展开记忆 `omni-synth-admin-nav-expanded`",
        "  （源仓库原键带旧品牌前缀，复刻时统一替换为上述中性名）；",
        "  详见 [`../../../../omni-synth-studio/docs/manuals/admin-menu-and-page-fields.md`](../../../../omni-synth-studio/docs/manuals/admin-menu-and-page-fields.md)。",
        "- 列表自定义字段：`tb_admin_page_field_config`，键 `(admin_id, page_field_type)`；",
        "  接口 `/common/adminPageField/{get,save,reset}AdminPageFieldConfig`。pageFieldType 注册表见上文手册。",
        "",
    ]
    write_text("01-modules-and-menus.md", "\n".join(lines))

    # ---------------- markdown: field dictionary
    lines = [
        "# 字段字典（真实系统字段）",
        "",
        "> 字段来源分三类，均标注在表中：",
        "> 1. **前端列定义**：从 `pages/**/index.jsx` 的 `getColumns` 静态提取 `title → dataIndex`；",
        "> 2. **线上接口字段**：`evidence/live-fields.json`，登录状态下调用列表接口后仅记录返回体字段名（不含业务数据）；",
        "> 3. **后端 DTO/PO**：`generated/backend-controllers.json` 中控制器方法签名涉及的请求/响应类。",
        ">",
        "> 本字典不复写字段名，不做「更优命名」。复刻时字段以本表为准。",
        "",
    ]
    for top in access:
        lines += [f"## {top.get('accessName','')}", ""]

        def collect_pages(items):
            out = []
            for it in items:
                sub = it.get("subAccessList") or []
                if sub:
                    out += collect_pages(sub)
                elif it.get("accessUrl"):
                    out.append(it)
            return out

        for it in collect_pages(top.get("subAccessList") or []):
            url = it["accessUrl"]
            ri = next((x for x in route_items if x["path"] == url), None)
            cols = (ri or {}).get("columns", [])
            pft = ", ".join((ri or {}).get("pageFieldTypes", []))
            lines.append(f"### {it.get('accessName','')} — `{url}`")
            lines.append("")
            lines.append(
                f"- 前端组件：`{(ri or {}).get('component','(未注册)')}`"
                + (f" · pageFieldType：`{pft}`" if pft else "")
            )
            if cols:
                lines.append(
                    "- 前端列：" + "；".join(f"`{c['dataIndex']}`({c['title']})" for c in cols)
                )
            else:
                lines.append("- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。")
            live_union = {}
            for api in (ri or {}).get("apis", []):
                lf = api.get("liveFields")
                if isinstance(lf, dict):
                    for _k, fields in lf.items():
                        for f in fields:
                            live_union[f] = live_union.get(f, 0) + 1
                elif isinstance(lf, list):
                    for f in lf:
                        live_union[f] = live_union.get(f, 0) + 1
            if live_union:
                lines.append("- 线上接口字段：" + "、".join(f"`{k}`" for k in sorted(live_union)))
            apis = (ri or {}).get("apis", [])
            if apis:
                lines.append(
                    "- 使用接口："
                    + "；".join(f"`{a['method']} {a['endpoint']}`" for a in apis[:20])
                    + (" …" if len(apis) > 20 else "")
                )
            types = sorted(
                {t for a in (ri or {}).get("apis", []) for b in a.get("backend", []) for t in b["types"]}
            )
            if types:
                lines.append("- 后端相关类型：" + "、".join(f"`{t}`" for t in types[:30]))
            lines.append("")
    write_text("02-field-dictionary.md", "\n".join(lines))

    # ---------------- markdown: api inventory
    unmatched = [s for s in services if s["endpoint"].lower() not in controllers_by_endpoint]
    lines = [
        "# 接口清单（前端 services → 后端 controller）",
        "",
        "> 从 `omni-synth-frontend/admin/src/services/*.js` 静态提取；",
        "> 后端映射从 `omni-synth-server/**/controller/**/*.java` 的 `@RequestMapping/@GetMapping/@PostMapping` 提取。",
        "> HTTP 方法以前端调用为准；含 `save/update/delete/export/send/sync` 的接口未做线上调用。",
        "",
        f"> 共 {len(services)} 个前端接口，其中 {len(unmatched)} 个在当前后端仓库未找到对应控制器；",
        "> 多见于历史遗留 service（如直播/ GPT 模块）。表中 `backend=-` 即属于此类，复刻范围需逐项确认。",
        "",
    ]
    by_file = defaultdict(list)
    for s in services:
        by_file[s["file"]].append(s)
    for file, items in by_file.items():
        lines += [f"## `{file}`", "", "| fn | method | endpoint | backend |", "|---|---|---|---|"]
        for s in items:
            mapped = controllers_by_endpoint.get(s["endpoint"].lower(), [])
            b = "; ".join(f"{c['class']}.{c['method']}" for c in mapped) if mapped else "-"
            lines.append(f"| `{s['fn']}` | {s['method']} | `{s['endpoint']}` | {b} |")
        lines.append("")
    write_text("03-api-inventory.md", "\n".join(lines))

    # ---------------- markdown: code map
    lines = [
        "# 前后端代码映射",
        "",
        "> 用于复刻时定位「菜单 URL → 前端页面 → 服务方法 → 后端控制器」的链路。",
        "",
        "| 菜单/路由 | 前端组件 | 页面目录 | 主要接口 | 后端控制器 |",
        "|---|---|---|---|---|",
    ]
    for ri in route_items:
        if not ri["pageDir"]:
            continue
        api_text = "; ".join(f"`{a['endpoint']}`" for a in ri["apis"][:8])
        be_text = "; ".join(
            f"{b['class']}.{b['method']}" for a in ri["apis"] for b in a.get("backend", [])[:3]
        )
        lines.append(
            f"| `{ri['path']}` | {ri['component']} | `{ri['pageDir']}` | {api_text or '-'} | {be_text or '-'} |"
        )
    lines += [
        "",
        "## 说明",
        "",
        "- 前端：Umi 3 + React 16 + Ant Design 4 + ProLayout/ProTable；构建脚本见 `omni-synth-frontend/admin/package.json`。",
        "- 后端：Java + Spring Boot（Maven 多模块），入口在 `omni-synth-server/`，控制器集中在",
        "  `xiaoke-project-template-application-business/src/main/java/.../controller/`。",
        "- 小程序：`omni-synth-frontend/miniprogram/`（Taro），不属于本次管理后台复刻范围，但字段命名应保持一致。",
        "- 「后端控制器」为 `-` 表示该页面调用的接口在当前后端仓库未匹配到控制器，需确认是否为历史遗留功能。",
        "- 菜单与列偏好 SQL/手册：`docs/manuals/admin-menu-and-page-fields.md`、`docs/sql/`。",
        "",
    ]
    write_text("04-code-map.md", "\n".join(lines))

    # ---------------- miniprogram json + markdown
    write_json("miniprogram-pages.json", mp_pages)
    write_json("miniprogram-services.json", mp_services)

    mp_by_path = {p["path"]: p for p in mp_pages}
    lines = [
        "# 小程序端功能模块与字段（代码静态整理）",
        "",
        "> 证据全部来自代码：`omni-synth-frontend/miniprogram/src/app.config.js`、",
        "> `src/pages/**`、`src/server/**`。未做线上抓取，不依赖截图。",
        "> 字段为静态提取结果：JSX 中的 `item.xxx / detail.xxx / filter.xxx` 等取值、表单占位符与中文标签；",
        "> 复刻时字段名以代码为准，中文文案以页面实际渲染为准。",
        "",
        "## 一、技术栈与入口",
        "",
        "- Taro 3.6.18 + React 18 + Redux + taro-ui；目标平台以微信小程序为主（也保留 H5/Alipay/QQ 等构建脚本）。",
        "- 页面注册：`src/app.config.js`；主包页面、分包、tabBar 均在该文件。",
        "- 请求封装：`src/utils/request.js`，接口集中在 `src/server/{common,home,login,notification,order,shop,user}`。",
        f"- 主包 {sum(1 for p in mp_pages if p['path'].startswith('pages/Home/'))} 页；"
        f"分包 {len(set(p['package'] for p in mp_packages))} 个共 {len(mp_packages)} 页；"
        f"tabBar {len([p for p in mp_pages if p['isTab']])} 个。",
        "",
        "## 二、tabBar（主入口）",
        "",
        "| pagePath | 标题 |",
        "|---|---|",
    ]
    for p in mp_pages:
        if p["isTab"]:
            lines.append(
                f"| `{p['path']}` | {p['title'] or mp_tabs.get(p['path'], '')} |"
            )
    lines += ["", "## 三、模块与页面", ""]
    groups = [("主包", [p for p in mp_pages if p["path"].startswith("pages/Home/")])]
    for root in ["pages/Login", "pages/Shop", "pages/User", "pages/Order", "pages/index"]:
        groups.append(
            (
                root.replace("pages/", ""),
                [p for p in mp_pages if p["path"].startswith(root + "/")],
            )
        )
    # 避免 pages/index 被主包 Home 组重复漏掉：以上分组已覆盖全部路径
    for gname, group in groups:
        lines += [f"### {gname}（{len(group)} 页）", "", "| 页面路径 | 标题 | 字段数 | 接口数 |", "|---|---|---:|---:|"]
        for p in group:
            lines.append(
                f"| `{p['path']}` | {p['title']} | {len(p['fields'])} | {len(p['apis'])} |"
            )
        lines.append("")

    lines += [
        "## 四、业务功能归类（按页面标题/路径归并，便于阅读）",
        "",
        "| 业务功能 | 代表页面 |",
        "|---|---|",
        "| 首页与工具 | `pages/Home/MicroPage`、`pages/Home/WxPageInfo`、`pages/Home/MessageList`、`pages/Home/QuestionCenter` |",
        "| 登录 | `pages/Login/LoginMobile`、`pages/Login/LoginSelect` |",
        "| 商品与商城 | `ShopDetail`、`ShopList`、`SearchList`、`PayShopDetail`、`ServiceList`、`PrizeList`、`RedMessage`、`VideoLook` |",
        "| 互助 / 帖子 / 问答 | `MutualAll`、`MutualAsk`、`MutualDetail`、`MutualQuestion`、`MyMutuaList`、`QaRecord` |",
        "| 课程 / 预约 / 排班 | `teachDetail`、`Calendar`、`Course`、`SelectedCourses`、`ScheduleList`、`ScheduleSearch`、`WorkList` |",
        "| 订单与门店审核 | `pages/Order/*` 共 18 页（订单、充值、预约、优惠券、门店审核入口） |",
        "| 我的资产与客户 | `RechargeRecord`、`CouponList`、`CustomerList`、`CustomerCreate`、`CustomerEdit`、`AddressBookList`、`MyCollect`、`CollectList`、`ShareCode`、`Active`、`ActiveJoin` |",
        "| 表单 / 问卷 / 外链 | `CollectWps`、`FormList`、`FormDemo`、`WebView`、`RenderLink` |",
        "",
        "> 该归类只为阅读索引；页面归属仍以 `app.config.js` 的 main/subPackages 为准。",
        "",
    ]

    lines += ["## 五、逐页字段与接口", ""]
    for gname, group in groups:
        lines += [f"### {gname}", ""]
        for p in group:
            lines.append(f"#### {p['title'] or p['path']} — `{p['path']}`")
            lines.append("")
            lines.append(f"- 代码目录：`{p['dir']}`")
            if p["fields"]:
                lines.append("- 字段：" + "、".join(f"`{f}`" for f in p["fields"]))
            else:
                lines.append("- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。")
            if p["labels"]:
                lines.append("- 文案/筛选项：" + "；".join(p["labels"][:25]))
            if p["apis"]:
                lines.append(
                    "- 接口："
                    + "；".join(f"`{a['method']} {a['endpoint']}`" for a in p["apis"])
                )
            lines.append("")

    lines += [
        "## 六、小程序接口清单",
        "",
        "| fn | method | endpoint | source |",
        "|---|---|---|---|",
    ]
    for s in mp_services:
        lines.append(
            f"| `{s['fn']}` | {s['method']} | `{s['endpoint']}` | `{s['file']}` |"
        )
    lines += [
        "",
        "> 注意：小程序部分接口与管理端共用（如 `/user/admin/searchUser`），字段名须与 `02-field-dictionary.md` 保持一致；",
        "> 门店端审核类接口（如 `pages/Order/*Check`）在管理端菜单中也有对应页面，属于「两端同字段、不同入口」。",
        "",
    ]
    write_text("05-miniprogram-modules-and-fields.md", "\n".join(lines))

    # ---------------- combined summary
    admin_modules = len(access)
    menu_leaf_count = sum(leaf_ids(top.get("subAccessList") or []) for top in access)
    lines = [
        "# 管理端 / 小程序端 模块与字段总览（代码视角）",
        "",
        "> 本总览只做索引与对照，不新增设计。详细证据见各分册。",
        "",
        "| 端 | 模块数 | 页面数 | 接口数 | 字段来源 |",
        "|---|---:|---:|---:|---|",
        f"| 管理端 admin | {admin_modules} | {len([r for r in route_items if r['pageDir']])}（其中菜单可见 {menu_leaf_count}） | {len(services)} | router.config.js + pages/**/index.jsx + services/*.js + 后端 controller |",
        f"| 小程序端 miniprogram | {len(set(p['path'].split('/')[1] for p in mp_pages))} | {len(mp_pages)} | {len(mp_services)} | app.config.js + pages/**/*.jsx + server/** |",
        "",
        "## 管理端模块",
        "",
    ]
    for top in access:
        lines.append(f"- **{top.get('accessName','')}**（id={top.get('id')}, weight={top.get('weight')}）")
    lines += [
        "",
        "详细菜单树与字段：[01-modules-and-menus.md](./01-modules-and-menus.md) · [02-field-dictionary.md](./02-field-dictionary.md)",
        "",
        "## 小程序端模块",
        "",
    ]
    for gname, group in groups:
        lines.append(f"- **{gname}**（{len(group)} 页）")
    lines += [
        "",
        "详细页面与字段：[05-miniprogram-modules-and-fields.md](./05-miniprogram-modules-and-fields.md)",
        "",
        "## 两端共用字段口径",
        "",
        "以下字段在两端重复出现，复刻时必须保持同名同义（不得由大模型重命名）：",
        "",
        "`- mobile / username / campusId / campusName / orderSn / payFee / realPayFee / totalFee / goodsStatus / status / createTime / payTime / verifyTime / rechargeMoney / couponCode / receiptNo / userId / adminId / roleIdentityList / buttonList / accessList`",
        "",
        "## 代码定位",
        "",
        "- 管理端入口：`omni-synth-frontend/admin/config/router.config.js`",
        "- 管理端字段：`omni-synth-frontend/admin/src/pages/**/index.jsx` 的 `getColumns`",
        "- 管理端接口：`omni-synth-frontend/admin/src/services/*.js`",
        "- 小程序入口：`omni-synth-frontend/miniprogram/src/app.config.js`",
        "- 小程序字段：`omni-synth-frontend/miniprogram/src/pages/**/*.jsx`",
        "- 小程序接口：`omni-synth-frontend/miniprogram/src/server/**/*.js`",
        "- 后端控制器：`omni-synth-server/**/controller/**/*.java`",
        "",
    ]
    write_text("00-admin-miniprogram-summary.md", "\n".join(lines))

    print(
        f"generated: {len(routes)} routes, {len(services)} services, "
        f"{len(pages)} pages, {len(controllers)} controller methods; "
        f"miniprogram {len(mp_pages)} pages, {len(mp_services)} services"
    )


if __name__ == "__main__":
    main()
