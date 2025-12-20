# SEO 与 OG 图片功能文档

## 🎯 功能概述

Mominus 现已集成业界顶级的 SEO（搜索引擎优化）系统和自动 OG（Open Graph）图片生成功能。

### ✨ 核心特性

1.  **动态 OG 图片生成**：每篇文章都会自动生成独特的社交分享图片
2.  **完整的 Meta 标签**：Open Graph、Twitter Cards、Schema.org 结构化数据
3.  **自动化集成**：无需手动配置，开箱即用

---

## 📸 OG 图片生成

### 工作原理

*   **端点**：`/og/[slug].png`
*   **技术栈**：Satori (SVG 生成) + Sharp (PNG 转换)
*   **自动化**：每篇博客文章在构建时自动生成对应的 OG 图片

### 设计元素

生成的 OG 图片包含：
*   **站点品牌**：左上角显示站点名称和品牌色块
*   **文章标题**：大字号、粗体显示
*   **文章描述**：副标题形式展示
*   **标签**：橙色胶囊样式（最多显示 4 个）
*   **发布日期**：底部左侧
*   **作者**：底部右侧，品牌色高亮

### 尺寸规格

*   **分辨率**：1200 x 630 像素
*   **格式**：PNG
*   **符合标准**：完美适配 Facebook、Twitter、微信、LinkedIn 等主流社交平台

### 示例

```
https://your-site.com/og/my-article-slug.png
```

---

## 🔍 SEO 组件

### 组件位置

`src/components/common/SEO.astro`

### 自动包含的标签

#### 基础 Meta 标签
*   `<title>`
*   `<meta name="description">`
*   `<link rel="canonical">`

#### Open Graph (Facebook, 微信)
*   `og:type`（website / article）
*   `og:url`
*   `og:title`
*   `og:description`
*   `og:image`（自动指向动态生成的 OG 图片）
*   `og:site_name`
*   `og:locale`
*   `article:published_time`（仅文章）
*   `article:author`（仅文章）
*   `article:tag`（仅文章）

#### Twitter Cards
*   `twitter:card`
*   `twitter:title`
*   `twitter:description`
*   `twitter:image`
*   `twitter:creator`

#### Schema.org JSON-LD
*   **WebPage** 结构化数据
*   **BlogPosting** 结构化数据（仅文章）
*   提升 Google 搜索结果中的富文本片段（Rich Snippets）展示

---

## 🛠️ 使用方法

### 自动应用（推荐）

对于博客文章，SEO 标签会自动应用。你只需要确保文章的 Frontmatter 包含以下字段：

```markdown
---
title: "我的文章标题"
description: "文章简介，建议 120-160 字符"
date: 2024-01-01
tags: ["技术", "设计"]
cover: ./images/cover.jpg  # 可选，如果不提供则使用自动生成的 OG 图片
author: "作者名"  # 可选，默认使用 siteConfig.author
---
```

### 手动使用（高级）

如果你要在自定义页面使用 SEO 组件：

```astro
---
import SEO from '../components/common/SEO.astro';
---

<head>
  <SEO 
    title="页面标题"
    description="页面描述"
    image="/custom-image.png"  # 可选
    article={{  # 可选，仅用于文章
      publishedTime: new Date('2024-01-01'),
      modifiedTime: new Date('2024-01-15'),
      author: "作者名",
      tags: ["标签1", "标签2"]
    }}
    noindex={false}  # 可选，设为 true 则告诉搜索引擎不索引此页
  />
</head>
```

---

## ⚙️ 配置

### 站点配置 (`src/config.ts`)

确保以下字段已正确配置：

```typescript
export const siteConfig = {
  title: 'Mominus',
  description: '捕捉灵感的瞬间，照亮思想的深度。',
  author: 'Mominus',
  site: 'https://your-domain.com',  // ⚠️ 重要：替换为你的真实域名
  twitter: '@your_twitter',  // 可选
  email: 'your@email.com',  // 可选
  // ... 其他配置
};
```

### 字体文件

OG 图片生成使用了 Inter 字体。字体文件位于：
*   `public/fonts/Inter-Bold.woff`
*   `public/fonts/Inter-Regular.woff`

如果你想使用自定义字体，可以替换这些文件并更新 `/src/pages/og/[...slug].png.ts` 中的字体加载逻辑。

---

## 🧪 测试与验证

### 本地测试

启动开发服务器后，访问：
```
http://localhost:4321/og/your-article-slug.png
```

你应该能看到动态生成的 OG 图片。

### 社交媒体验证工具

**Facebook Sharing Debugger**
https://developers.facebook.com/tools/debug/

**Twitter Card Validator**
https://cards-dev.twitter.com/validator

**LinkedIn Post Inspector**
https://www.linkedin.com/post-inspector/

**微信链接预览**
在微信中直接发送链接查看预览

### Google Rich Results Test

https://search.google.com/test/rich-results

测试 Schema.org 结构化数据是否被正确识别。

---

## 📊 性能优化

### 缓存策略

OG 图片生成的 API 端点设置了永久缓存：
```
Cache-Control: public, max-age=31536000, immutable
```

这意味着：
*   图片生成一次后，会被浏览器和 CDN 永久缓存
*   对于静态站点，图片在构建时生成，无运行时开销

### 构建优化建议

如果你的博客有大量文章（100+ 篇），可以考虑：
1.  使用增量构建（Astro 2.0+ 支持）
2.  使用 CDN（如 Cloudflare、Vercel）自动缓存 OG 图片

---

## 🎨 自定义 OG 图片设计

如果你想修改 OG 图片的视觉风格，编辑 `src/pages/og/[...slug].png.ts`：

### 修改颜色

```typescript
backgroundColor: '#fff',  // 背景色
// 品牌色（橙色方块和标签）
backgroundColor: '#F26B3A',
color: '#F26B3A',
```

### 修改布局

Satori 使用类似 React 的 JSX 语法和 Flexbox 布局。你可以调整：
*   `fontSize`：字体大小
*   `padding`：内边距
*   `gap`：元素间距
*   `flexDirection`：排列方向

### 修改字体

替换 `public/fonts/` 中的字体文件，并更新加载逻辑。

---

## 🚀 部署检查清单

- [ ] 确保 `siteConfig.site` 设置为真实域名（不是 localhost）
- [ ] 测试至少 3 篇文章的 OG 图片是否正确生成
- [ ] 使用社交媒体验证工具检查分享预览
- [ ] 使用 Google Rich Results Test 验证结构化数据
- [ ] 检查网站在搜索引擎中的 meta description 是否正确

---

## ❓ 常见问题

### Q: 为什么我的 OG 图片不显示？

A: 检查以下几点：
1.  域名是否正确配置（`siteConfig.site`）
2.  文章 slug 是否正确
3.  使用社交媒体调试工具清除缓存

### Q: 能否使用自定义图片代替自动生成的 OG 图片？

A: 可以。在文章的 Frontmatter 中设置 `cover` 字段：
```yaml
cover: ./images/my-custom-og.jpg
```

### Q: OG 图片支持中文吗？

A: 支持。Inter 字体包含中文字符集。

### Q: 图片生成失败怎么办？

A: 检查：
1.  字体文件是否存在（`public/fonts/`）
2.  Sharp 依赖是否正确安装（`npm install sharp`）
3.  查看构建日志中的错误信息

---

## 📚 扩展阅读

*   [Open Graph Protocol](https://ogp.me/)
*   [Twitter Cards Documentation](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
*   [Schema.org BlogPosting](https://schema.org/BlogPosting)
*   [Satori Documentation](https://github.com/vercel/satori)

---

**🎉 恭喜！你的博客现在拥有了专业级的 SEO 和社交分享能力。**
