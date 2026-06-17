# 个人作品集网站 — 给 AI 助手的指引

## 项目概述

这是一个温暖文艺风的个人作品集网站，使用 Next.js + Tailwind CSS + Framer Motion 构建。

## 关键文件

- **`src/lib/config.ts`** — 唯一的内容配置文件，非技术用户只需要改这里
- **`src/app/globals.css`** — 全局样式、暖色主题、毛玻璃效果
- **`src/app/layout.tsx`** — 根布局（字体、主题）
- **`src/app/page.tsx`** — 首页（所有 section 组合）
- **`src/components/layout/Navbar.tsx`** — 顶部导航栏
- **`src/components/sections/HeroSection.tsx`** — 首屏英雄区
- **`src/components/sections/AboutSection.tsx`** — 关于我 + 时间线
- **`src/components/sections/ProjectsSection.tsx`** — 项目展示
- **`src/app/blog/[slug]/page.tsx`** — 博客文章详情（读取 src/content/blog/ 下的 .mdx）

## 配色方案

- 亮色：奶油白底 `#FFF8F0`，蜜桃粉 `#E8A87C`，珊瑚红 `#D4726E`
- 暗色：暖深棕底 `#1A1412`，暖蜜桃 `#D4956A`
- 通过 `html.dark` class 切换主题

## 内容管理

所有用户内容在 `src/lib/config.ts` 中。修改后刷新即生效。
博客文章在 `src/content/blog/[slug].mdx` 中，用 Markdown 格式。

## 注意事项

- 不使用 lucide-react 的 GitHub 图标（不存在），使用内联 SVG
- 图片路径在 `public/` 目录下
- 主题切换通过 localStorage 持久化
