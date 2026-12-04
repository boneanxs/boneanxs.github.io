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
