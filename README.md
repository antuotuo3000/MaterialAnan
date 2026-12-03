# 王安安数据中心 · MaterialAnan (Material Design 3)

基于 **Google Material Design 3 (M3)** 与 [**M3 Divider Specs**](https://m3.material.io/components/divider/specs) 全面重构的纯静态个人价值投资研究档案库，源自 [antuotuo3000/Anan](https://github.com/antuotuo3000/Anan)，保留全部 **419 份交互式深度研报**与 **87 家全球顶级公司 / 投资大师档案**，零后端、零打包构建依赖。

---

## Material Design 3 核心重构亮点

### 1. M3 Divider 规范实现（`m3.material.io/components/divider/specs`）
严格遵循官方 Design Tokens 与尺寸规范，并在首页 **M3 Divider Specs & Studio** 提供实时交互标本：
- **色彩角色（Color Role）**：`--md-comp-divider-color: var(--md-sys-color-outline-variant)`（自动适配 Light / Warm Paper / Dark 三套表面主题）
- **厚度（Thickness）**：`1dp`（`1px`）
- **全宽分割线（Full-width）**：`.md-divider--full`（`100%` 宽度，用于区块与顶栏分隔）
- **单侧缩进分割线（Inset）**：`.md-divider--inset`（左 `16dp` / 右 `0dp`，用于列表项与搜索结果分隔）
- **双向缩进分割线（Middle-inset）**：`.md-divider--middle-inset`（左 `16dp` / 右 `16dp`，用于卡片内部与定制工具条分隔）
- **子标题与外边距**：分割线与辅助文本间距 `4dp`，右侧 / 底部外边距 `8dp`

### 2. M3 色彩角色、表面层级与动态配色（Dynamic Color）
- 完整的 **5 级 Tone-based Surface Container** 体系（`surface-container-lowest` → `highest`），彻底告别扁平无层次背景。
- 支持 **5 套 M3 动态配色种子（Seed）**：Material Blue（默认）、Forest Sage、Warm Terracotta、Deep Teal、Slate Neutral。
- 支持 **3 套阅读表面主题**：Pure Light / Warm Paper / Dark，以及 **3 级 M3 形状尺度（Shape Scale）**：Small / Medium / Large，全部状态通过 `localStorage` 跨页实时持久化。

### 3. 全站 M3 组件与 419 份研报统一换肤
- **M3 Top App Bar + Modal Navigation Drawer + 56dp Pill Search View**（快捷键 `/` 或 `⌘K` 全站检索 419 份研报与章节）
- **M3 Filter Chips**（带选中态勾选图标与计数胶囊）、**M3 Segmented Buttons**、**M3 Cards**、**M3 Linear Progress** 与 **M3 Snackbar**
- 通过统一重构 [`assets/site-header.css`](assets/site-header.css)、[`assets/site-header.js`](assets/site-header.js) 与 [`assets/report-sidebar.css`](assets/report-sidebar.css)，全部 **419 份独立交互研报**（含左侧 5 列编号系列网格与章节目录 Scroll-Spy）均无缝升级为 Material Design 3 视觉体系。

---

## 目录结构

```text
MaterialAnan/
├── index.html                  # M3 首页（动态 Hero / 四维交互展台 / 实时研报预览 / 8 大旗舰档案 / M3 Divider & 主题工坊）
├── blocks.html                 # M3 全站研报库（419 份研报、87 家主体、56dp M3 Search Bar 与 Filter Chips）
├── google-executives.html      # M3 公司 / 投资大师档案页（支持 ?company= 与 ?cat=，含特别推荐与多系列分卷）
├── steve-jobs.html             # 史蒂夫·乔布斯专论根路径入口
├── reports/                    # 419 份交互式深度研报 HTML
├── styles/
│   ├── m3-tokens.css           # M3 Color Roles / Divider Tokens / Shape Scale / Typography / Motion
│   ├── m3-components.css       # M3 Divider / Buttons / Chips / Cards / Segmented / Fields / Snackbar
│   ├── m3-layout.css           # 门户页 M3 布局样式
│   └── report-alignui.css      # 兼容旧研报引用的 M3 覆写样式
├── assets/
│   ├── reports-catalog.js      # 全站 419 份研报与 87 个主体统一数据索引
│   ├── site-header.css         # 统一 M3 Top App Bar / Navigation Drawer / Search View / Footer 样式
│   ├── site-header.js          # 统一 M3 壳层、跨页主题与中英双语同步、研报系列导航与页脚脚本
│   ├── report-sidebar.css      # 419 份研报统一 M3 侧边抽屉与主体表面换肤样式
│   └── *.jpg                   # 封面与头像视觉素材
├── js/
│   ├── home.js                 # 首页 M3 交互与 Divider Specs Studio 脚本
│   └── report-alignui.js       # 兼容旧研报的 M3 参数桥接脚本
├── docs/                       # 【线上发布目录】GitHub Pages (/docs) 与 Cloudflare Pages 共用镜像
└── wrangler.toml               # Cloudflare Pages 配置（pages_build_output_dir = "docs"）
```

---

## 本地预览

纯静态站点，无需安装依赖或构建步骤，直接启动静态服务器即可：

```bash
python3 -m http.server 8080 --directory docs
```

---

## 免责声明

本站刊载的所有公司分析、高管档案、企业文化研究及估值讨论均为作者个人基于公开资料整理的独立研究与复盘笔记，仅用于学习交流，不构成任何形式的投资建议。