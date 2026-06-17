# Ac 的个人作品集网站

温暖文艺风的个人作品集网站，包含简历展示、博客文章、照片相册等功能。

## 功能特性

- 🎨 温暖文艺风格，奶油白 + 蜜桃粉配色
- 🌙 深色/浅色模式切换
- 👤 个人简介与时间线
- ⚡ 技能栈展示
- 💼 项目作品集
- 📝 博客文章（Markdown/MDX）
- 📷 照片相册（瀑布流 + 灯箱）
- 📱 响应式设计，完美适配手机端
- ✨ 流畅的滚动动画

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 打开浏览器访问 http://localhost:3000
```

## 如何修改内容

**只需要编辑一个文件：** `src/lib/config.ts`

在这里修改你的：
- 姓名、头像、简介、标签
- 社交媒体链接（GitHub、微信、QQ、邮箱）
- 人生时间线
- 项目列表
- 技能图标
- 相册照片
- 页脚版权和 ICP 备案信息

## 如何添加博客文章

1. 在 `src/lib/config.ts` 中添加文章元数据（标题、日期、摘要、标签）
2. 在 `src/content/blog/` 下创建 `[文章名].mdx` 文件

示例：
```markdown
---
title: "我的文章标题"
date: "2025-06-15"
tags: ["技术", "教程"]
excerpt: "文章摘要..."
---

# 正文内容

用 Markdown 写就好！
```

## 如何替换图片

- 头像：放到 `public/img/avatar.png`
- 微信/QQ二维码：放到 `public/img/wxzsm.jpg` 和 `public/img/qq1.jpg`
- 项目封面：放到 `public/img/` 下
- 相册照片：放到 `public/gallery/` 下

## 部署到 Vercel

1. 将项目推送到 GitHub
2. 登录 [Vercel](https://vercel.com)
3. 点击 "New Project"，导入你的仓库
4. Vercel 会自动检测 Next.js，点击 "Deploy"
5. 等待 ~2 分钟，获得你的公网链接

## 技术栈

- **框架**: Next.js 15 (App Router)
- **样式**: Tailwind CSS v4
- **动画**: Framer Motion
- **博客**: MDX
- **图标**: Lucide React
