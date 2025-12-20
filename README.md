<div align="center">

# Mominus

![Mominus Banner](public/banner.png)

**捕捉灵感的瞬间，照亮思想的深度。**

*A minimal, elegant, and high-performance Astro blog theme.*

[![Astro](https://img.shields.io/badge/Astro-5.15-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

[演示 Demo](https://your-demo-site.com) · [文档 Docs](#-文档) · [快速开始](#-快速开始) · [反馈 Issues](https://github.com/yourusername/mominus/issues)

</div>

---

## 📖 目录

- [特性](#-特性)
- [快速开始](#-快速开始)
- [项目结构](#-项目结构)
- [配置](#️-配置)
- [内容创作](#-内容创作)
- [定制](#-定制)
- [文档](#-文档)
- [技术栈](#️-技术栈)
- [部署](#-部署)
- [贡献](#-贡献)
- [许可证](#-许可证)

---

## ✨ 特性

### 🎨 设计与体验
| 特性 | 描述 |
|------|------|
| **极简设计** | 专注内容，无干扰的阅读排版 |
| **暗黑模式** | 系统偏好自动切换，无闪烁（FOUC-free） |
| **响应式布局** | 桌面、平板、手机完美适配 |
| **移动端菜单** | 汉堡菜单，流畅的展开/收起动画 |


### ⚡ 性能与优化
| 特性 | 描述 |
|------|------|
| **极致性能** | Astro 静态生成，Lighthouse 接近满分 |
| **图片优化** | Sharp 处理，自动 WebP 转换，防止 CLS |
| **渐进增强** | JavaScript 可选，核心功能纯 HTML/CSS |
| **预加载** | 链接悬停时预加载，提升导航速度 |

### 💡 功能亮点
| 特性 | 描述 |
|------|------|
| **全站搜索** | Fuse.js 模糊搜索，关键词高亮，`Cmd/Ctrl + K` 快捷键 |
| **代码高亮** | Shiki 双主题，支持文件名、Diff、行高亮 → [详细文档](./CODE_HIGHLIGHTING.md) |
| **动态 OG 图片** | Satori 自动生成社交分享图，完美支持中文 |
| **图片灯箱** | medium-zoom 驱动，点击图片全屏查看 |
| **智能目录** | 自动生成 TOC，滚动时高亮当前章节 |
| **标签系统** | 完整的标签归档、计数和导航 |
| **文章归档** | 按年份分组的时间线归档 |
| **RSS 订阅** | 自动生成 RSS 2.0 Feed |
| **Sitemap** | 构建时自动生成站点地图 |
| **Decap CMS** | 可选的可视化内容管理界面 |

### 🔍 SEO 优化
| 特性 | 描述 |
|------|------|
| **Open Graph** | 完整的社交分享元数据 |
| **Twitter Cards** | Summary Large Image 大图卡片 |
| **Schema.org** | Article 结构化数据，提升搜索展示 |
| **Canonical URL** | 规范链接，避免重复内容 |
| **Meta 标签** | 完整的 title、description、keywords |

## 📁 项目结构

```
Mominus/
├── public/                 # 静态资源
│   ├── fonts/             # OG 图片生成字体
│   │   ├── NotoSansSC-Bold.ttf
│   │   └── NotoSansSC-Regular.ttf
│   ├── banner.png         # 网站横幅
│   ├── favicon.svg        # 网站图标
│   └── logo.svg           # Logo
├── src/
│   ├── assets/            # 优化资源（图片等）
│   ├── components/        # UI 组件
│   │   ├── common/        # 通用组件
│   │   │   ├── Header.astro    # 响应式导航（含移动端菜单）
│   │   │   ├── Footer.astro
│   │   │   ├── Head.astro
│   │   │   ├── Search.tsx      # 全站搜索组件 ⭐
│   │   │   ├── SEO.astro       # SEO 组件 ⭐
│   │   │   ├── Lightbox.astro  # 图片灯箱 ⭐
│   │   │   └── ThemeToggle.astro
│   │   └── ui/            # UI 组件
│   │       ├── CodeBlock.astro # 代码块增强 ⭐
│   │       ├── PostCard.astro
│   │       ├── Tag.astro
│   │       ├── Datetime.astro
│   │       ├── TableOfContents.astro
│   │       └── ProseImg.astro
│   ├── content/           # 内容集合
│   │   ├── blog/          # 博客文章（MD/MDX）
│   │   └── pages/         # 页面（关于等）
│   ├── layouts/           # 布局模板
│   ├── pages/             # 路由页面
│   │   ├── og/
│   │   │   └── [...slug].png.ts  # OG 图片生成 API ⭐
│   │   ├── search-index.json.ts   # 搜索索引生成 ⭐
│   │   └── ...
│   ├── styles/            # 全局样式
│   │   ├── global.css     # 全局样式
│   │   └── codeblock.css  # 代码块样式
│   ├── utils/             # 工具函数
│   │   ├── code-block/    # 代码块工具模块 ⭐
│   │   ├── shiki-transformer-title.mjs
│   │   ├── rehype-code-title.mjs
│   │   └── post.ts
│   ├── types.ts           # 类型定义
│   └── config.ts          # 站点配置
├── docs/                  # 文档
│   └── SEO.md            # SEO 功能详细文档 ⭐
├── astro.config.mjs       # Astro 配置
├── tailwind.config.mjs    # Tailwind 配置
└── package.json
```

> ⭐ 标记为新增功能相关文件

## 🚀 快速开始

### 环境要求

- **Node.js** 18.x 或更高版本
- **包管理器** npm / pnpm / yarn

### 安装

```bash
# 克隆项目
git clone https://github.com/yourusername/mominus.git
cd mominus

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:4321 查看效果。

### 常用命令

| 命令 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览构建结果 |

---

## ⚙️ 配置

### 站点配置

编辑 `src/config.ts`：

```typescript
import type { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
    // 基本信息
    title: 'Mominus',
    description: '捕捉灵感的瞬间，照亮思想的深度。',
    author: 'Your Name',
    site: 'https://your-domain.com/',    // ❗ 部署前必须修改
    
    // 社交信息（可选）
    twitter: '@your_twitter',
    email: 'your@email.com',
    
    // 导航链接
    navLinks: [
        { href: '/', label: '首页' },
        { href: '/archived', label: '归档' },
        { href: '/tags', label: '标签' },
        { href: '/about', label: '关于' },
    ],
    
    // 社交链接
    socialLinks: [
        { href: 'https://github.com/your-username', label: 'GitHub' },
        { href: 'https://twitter.com/your-username', label: 'Twitter' },
        { href: '/rss.xml', label: 'RSS' },
    ],
    
    // UI 文本（支持国际化）
    ui: {
        recentPosts: '最新文章',
        archive: '文章归档',
        tags: '标签',
        about: '关于我',
        viewAll: '查看所有文章 →',
        pageNotFound: '页面未找到',
        backToHome: '返回首页',
    },
    
    postsPerPage: 5,
};
```

### Astro 配置

编辑 `astro.config.mjs`：

```javascript
export default defineConfig({
    site: 'https://your-domain.com/',    // 与 config.ts 保持一致
    markdown: {
        shikiConfig: {
            themes: {
                light: 'github-light',       // 亮色主题
                dark: 'github-dark-dimmed',  // 暗色主题
            },
            wrap: true,
        }
    },
});
```

> 💡 **提示**：`site` 配置必须与 `src/config.ts` 中的 `site` 保持一致，用于生成 RSS、Sitemap 和 OG 图片。

### 主题颜色

编辑 `src/styles/global.css`：

```css
:root {
    --accent: #EA580C;      /* 主题强调色 */
    --background: #FAFAFA;  /* 背景色 */
    --surface: #FFFFFF;     /* 表面色 */
}

.dark {
    --accent: #F97316;
    --background: #121212;
    --surface: #1E1E1E;
}
```

---

## 📝 内容创作

### 创建文章

在 `src/content/blog/` 目录下创建 `.md` 或 `.mdx` 文件：

```markdown
---
title: '文章标题'
description: '文章描述（用于 SEO）'
date: 2025-01-01
tags: ['标签1', '标签2']
cover: '../../assets/images/cover.jpg'  # 可选
draft: false                            # 草稿模式
---

文章正文内容...
```

### Frontmatter 字段

| 字段 | 必填 | 说明 |
|------|------|------|
| `title` | ✅ | 文章标题 |
| `description` | - | SEO 描述 |
| `date` | ✅ | 发布日期 |
| `tags` | - | 标签数组 |
| `cover` | - | 封面图片 |
| `draft` | - | 草稿模式（默认 false）|

### 关于页面

编辑 `src/content/pages/about.md` 修改关于页面内容。

### 示例文章

项目包含多个示例文章，展示各种功能：

| 文章 | 内容 |
|------|------|
| `welcome.mdx` | 欢迎页面 |
| `code-highlighting-showcase.mdx` | 代码高亮功能演示 |
| `seo-optimization-showcase.mdx` | SEO 功能演示 |
| `markdown-showcase.mdx` | Markdown 语法演示 |
| `dark-mode-implementation.mdx` | 暗黑模式实现 |
| `design-philosophy.mdx` | 设计理念 |

> 💡 **提示**：可以删除示例文章，只保留作为参考的内容。

---

## 🎨 定制

### Decap CMS（可选）

集成 [Decap CMS](https://decapcms.org/) 可视化内容管理：

```bash
# 本地开发
npm run dev
npx decap-server  # 另一个终端
# 访问 http://localhost:4321/admin/
```

配置文件：`public/admin/config.yml`

### 添加新页面

在 `src/pages/` 创建 `.astro` 文件：

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="新页面">
    <h1>这是新页面</h1>
</BaseLayout>
```

### 组件定制

| 目录 | 内容 |
|------|------|
| `src/components/common/` | Header, Footer, Search, SEO 等 |
| `src/components/ui/` | PostCard, Tag, CodeBlock 等 |

---

## 📚 文档

| 文档 | 描述 |
|------|------|
| [CODE_HIGHLIGHTING.md](./CODE_HIGHLIGHTING.md) | 代码高亮功能完整指南 |
| [docs/SEO.md](./docs/SEO.md) | SEO 和 OG 图片配置 |

---

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| **框架** | [Astro 5.15](https://astro.build), [React 19](https://react.dev) |
| **样式** | [Tailwind CSS 3.4](https://tailwindcss.com), [@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin) |
| **内容** | MDX, [Decap CMS](https://decapcms.org/) |
| **搜索** | [Fuse.js](https://fusejs.io/) |
| **图片** | [Satori](https://github.com/vercel/satori), [Sharp](https://sharp.pixelplumbing.com/), [medium-zoom](https://medium-zoom.francoischalifour.com/) |
| **图标** | [Lucide React](https://lucide.dev/) |
| **代码高亮** | [Shiki](https://shiki.style/) + [@shikijs/transformers](https://shiki.style/packages/transformers) |
| **类型** | TypeScript |

---

## 🚢 部署

### 部署前检查清单

- [ ] 修改 `src/config.ts` 中的 `site` 为你的域名
- [ ] 修改 `astro.config.mjs` 中的 `site` 保持一致
- [ ] 更新 `title`、`description`、`author` 信息
- [ ] 配置社交链接 `socialLinks`
- [ ] 删除或修改示例文章
- [ ] 更新 `public/admin/config.yml` 中的仓库信息（如使用 CMS）

### 部署平台

支持所有静态网站托管平台：

| 平台 | 方式 |
|------|------|
| **Vercel** (推荐) | 导入 GitHub 仓库，自动部署 |
| **Netlify** | 构建命令 `npm run build`，发布目录 `dist` |
| **GitHub Pages** | 推送 `dist/` 到 `gh-pages` 分支 |
| **Cloudflare Pages** | 连接 GitHub，自动部署 |

```bash
# Vercel CLI
npm i -g vercel && vercel
```

---

## 🤝 贡献

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add AmazingFeature'`)
4. 推送分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

### 报告问题

- 使用 [GitHub Issues](https://github.com/yourusername/mominus/issues) 报告 Bug
- 提供复现步骤和环境信息

---

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。

---

<div align="center">

**如果这个项目对你有帮助，请给一个 ⭐ Star！**

Made with ❤️ by [Mominus](https://github.com/yourusername)

</div>


