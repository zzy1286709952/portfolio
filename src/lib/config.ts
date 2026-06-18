// ============================================================
//  【已废弃】个人网站内容配置文件
//  请使用后台管理系统编辑内容：http://你的域名/admin
//  此文件仅作为种子数据和降级方案保留。
// ============================================================

export const siteConfig = {
  // ===== 基本信息 =====
  name: "Ac",                        // 你的名字 / 昵称
  displayName: "Ac",                 // 页面上显示的显示名
  tagline: "全栈开发者 · 创意思考者",  // 一句话介绍
  motto: "少年驰骋的风比黄金珍贵",     // 座右铭
  avatar: "/img/avatar.png",         // 头像图片路径（放在 public/img/ 下）
  location: "中国·河南",              // 所在地
  school: "西亚斯学院",               // 学校
  age: "22",                         // 年龄
  gender: "男",                       // 性别
  occupation: "银行 / Linux / 前端 / 实施", // 职业方向
  description:
    "你好！我是 Ac，一个热爱技术和创作的全栈开发者。喜欢折腾 Linux、写前端、做有意思的小项目。生活不止代码，还有诗和远方。",

  // ===== 标签（显示在个人简介下方的小徽章） =====
  tags: ["Ac", "男", "22岁", "银行", "Linux", "前端", "实施", "出差"],

  // ===== 社交链接 =====
  github: "https://github.com/zzy1286709952",
  email: "1286709952@qq.com",
  wechatQR: "/img/wxzsm.jpg",        // 微信二维码图片（放在 public/img/ 下）
  qqQR: "/img/qq1.jpg",              // QQ二维码图片（放在 public/img/ 下）
  facebook: "",                      // Facebook 链接（可选）
  twitter: "",                       // Twitter/X 链接（可选）
  linkedin: "",                      // LinkedIn 链接（可选）

  // ===== 人生时间线 =====
  timeline: [
    { year: "2025", event: "开始搭建个人作品集网站" },
    { year: "2024", event: "加入银行业，开启职业生涯" },
    { year: "2023上", event: "完成 ICP 备案" },
    { year: "2023下", event: "从西亚斯学院毕业" },
    { year: "2021", event: "踏上自我提升之路" },
    { year: "2018", event: "制作第一个网站" },
  ],

  // ===== 项目列表 =====
  projects: [
    {
      id: 1,
      title: "搬家通知",
      description: "微信扫码通知系统",
      link: "https://example.com",
      image: "/img/i1.png",
      tags: ["微信小程序", "通知系统"],
    },
    {
      id: 2,
      title: "爱情菜单",
      description: "Ac & Meimei 的甜蜜日常",
      link: "https://example.com",
      image: "/img/i4.png",
      tags: ["Vue", "全栈"],
    },
    {
      id: 3,
      title: "抖音自动消息",
      description: "自动化消息发送工具",
      link: "https://example.com",
      image: "/img/i2.png",
      tags: ["Python", "自动化"],
    },
    {
      id: 4,
      title: "个人主页",
      description: "基于 HTML/CSS/JS 的个人作品集网站",
      link: "https://example.com",
      image: "/img/i3.png",
      tags: ["HTML", "CSS"],
    },
  ],

  // ===== 技能图标列表 =====
  // 支持的图标名见 skill-icons-ts 文档
  skills: [
    "React",
    "NextJS",
    "Vue",
    "NodeJS",
    "Python",
    "Docker",
    "Linux",
    "Git",
    "TailwindCSS",
    "MySQL",
  ],

  // ===== 相册照片 =====
  galleryPhotos: [
    { src: "/gallery/photo1.jpg", alt: "照片描述 1", category: "生活" },
    { src: "/gallery/photo2.jpg", alt: "照片描述 2", category: "旅行" },
    { src: "/gallery/photo3.jpg", alt: "照片描述 3", category: "风景" },
    { src: "/gallery/photo4.jpg", alt: "照片描述 4", category: "日常" },
    { src: "/gallery/photo5.jpg", alt: "照片描述 5", category: "旅行" },
    { src: "/gallery/photo6.jpg", alt: "照片描述 6", category: "生活" },
  ],

  // ===== 页脚 =====
  footer: {
    copyright: "Ac",
    icp: "豫ICP备2023015852号-1",
    icpLink: "https://beian.miit.gov.cn/",
  },
} as const;

export const galleryPhotos = siteConfig.galleryPhotos;

// ===== 博客文章元数据 =====
// 实际文章内容写在 content/blog/[slug].mdx 文件中
export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  coverImage?: string;
}

export const blogPosts: BlogPostMeta[] = [
  {
    slug: "hello-world",
    title: "你好，世界！",
    date: "2025-01-15",
    excerpt: "这是我的第一篇博客文章，欢迎来到我的个人网站。",
    tags: ["生活", "随笔"],
  },
  {
    slug: "my-journey",
    title: "我的学习之路",
    date: "2025-02-20",
    excerpt: "从零基础到全栈开发，记录我的成长历程。",
    tags: ["技术", "成长"],
  },
  {
    slug: "linux-tips",
    title: "Linux 实用小技巧",
    date: "2025-03-10",
    excerpt: "分享一些我在日常工作中积累的 Linux 使用技巧。",
    tags: ["技术", "Linux"],
  },
];
