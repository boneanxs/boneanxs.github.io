# Rexan's blog

个人博客源码，基于 [Astro](https://astro.build)，部署在 <https://boneanxs.github.io>。

## 日常使用

```sh
npm install        # 首次
npm run dev        # 本地预览 http://localhost:4321
npm run build      # 构建到 dist/（含 Pagefind 搜索索引）
npm run preview    # 预览构建结果（可测试搜索）
```

推送到 `main` 分支后，GitHub Actions 自动构建并发布。

## 写文章

在 `src/content/blog/` 下新建 `文章slug/index.md`（图片放在同一目录，用 `./xxx.png` 引用），
或直接新建 `文章slug.md`：

```markdown
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-02
tags: [机器学习, 笔记]
category: 笔记        # 可选
heroImage: ./cover.jpg # 可选
draft: true           # 可选，草稿只在 dev 模式可见
---

正文，支持 $行内公式$ 和

$$
块级公式
$$
```

## 双语（中文 / English）

中文是默认语言，路由在根路径（`/`、`/posts/xxx/`、`/tags/xxx/`）；英文在 `/en/` 下（`/en/`、`/en/posts/xxx/`……）。

- **英文文章**：和中文版放在同一个目录，文件名用 `index-en.md`：

  ```
  src/content/blog/文章slug/
  ├── index.md      # 中文 → /posts/文章slug/
  ├── index-en.md   # 英文 → /en/posts/文章slug/
  └── cover.png     # 两个版本都用 ./cover.png 引用
  ```

  语言由文件名决定（不需要在 frontmatter 里写），并决定文章的 URL 和 `<html lang>`。
  同一目录下的两个文件互为译文：页头的语言切换按钮和文章顶部会互相链接，并输出 `hreflang`。
  只有英文、没有中文的文章也可以只放一个 `index-en.md`。
- **列表页**：每篇文章只出现一次，优先显示当前语言的版本；没有译文时显示原文并标注 `ZH` / `EN`。
- **界面文字**：都在 `src/i18n/ui.ts` 的字典里，新增文字时两种语言都要加。
- **页面**：共享视图在 `src/views/`，`src/pages/` 和 `src/pages/en/` 下只是很薄的路由文件；关于页分别是 `src/pages/about.md` 和 `src/pages/en/about.md`。
- RSS：`/rss.xml`（中文）与 `/en/rss.xml`（英文）。搜索按 `<html lang>` 分语言建索引。

## 结构

| 路径 | 说明 |
|---|---|
| `src/content/blog/` | 文章（Markdown） |
| `src/consts.ts` | 站点标题、描述、Giscus 评论配置 |
| `src/pages/`、`src/pages/en/` | 页面路由：首页、文章、标签、搜索、关于、RSS |
| `src/views/` | 各语言共享的页面视图 |
| `src/i18n/ui.ts` | 界面文字字典与语言工具函数 |
| `src/layouts/`、`src/components/` | 布局与组件 |
| `src/redirects.json` | 旧 Hexo 链接 → 新链接的重定向 |
| `plugins/satteri-katex.mjs` | 构建时用 KaTeX 渲染公式 |

## 访问统计（Cloudflare Web Analytics）

1. 登录 <https://dash.cloudflare.com> → Analytics & Logs → Web Analytics → Add a site
2. 填 `boneanxs.github.io`，选择手动安装 JS snippet
3. 把 snippet 里 `"token": "..."` 的值填到 `src/consts.ts` 的 `CF_ANALYTICS_TOKEN`

统计脚本只在正式构建（`npm run build`）时加入，本地 `npm run dev` 不会计数。

## 开启评论（Giscus）

1. 仓库 Settings → General → Features 勾选 **Discussions**
2. 安装 [giscus app](https://github.com/apps/giscus) 到本仓库
3. 在 <https://giscus.app/zh-CN> 生成配置，把 `repoId`、`categoryId` 填到 `src/consts.ts` 的 `GISCUS`
