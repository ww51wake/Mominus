# SEO 与 OG 图片

## 概览

Mominus 的 SEO 体系由三部分组成：

1. `src/components/common/SEO.astro` 负责 meta、canonical、Open Graph、Twitter Card 与 JSON-LD。
2. `src/pages/rss.xml.js` 负责 RSS。
3. `src/pages/og/[...slug].png.ts` 在构建时为每篇文章生成 OG 图片。

## 关键约束

### `SITE_URL`

生产环境推荐始终设置 `SITE_URL`。

原因：

- `@astrojs/sitemap` 只有在站点 URL 已知时才会产出 `sitemap-index.xml`
- canonical、`og:url`、`twitter:url` 需要绝对 URL
- RSS 需要绝对链接才适合作为正式订阅源

未设置 `SITE_URL` 时：

- 站点仍可构建
- `sitemap` 不会生成
- SEO 组件会退回相对路径
- RSS 会退回相对链接版本

推荐在本地用 `.env.local`，在线上用平台环境变量。

示例：

```bash
SITE_URL=https://your-domain.com
SITE_TITLE=Mominus
SITE_DESCRIPTION=捕捉灵感的瞬间，照亮思想的深度。
SITE_AUTHOR=Your Name
TWITTER_HANDLE=@your_twitter
GITHUB_URL=https://github.com/your-username
CONTACT_EMAIL=hello@example.com
```

## SEO 组件

位置：`src/components/common/SEO.astro`

自动输出：

- `<title>`
- `<meta name="description">`
- `<link rel="canonical">`
- `og:*`
- `twitter:*`
- `article:*`
- `WebPage` / `BlogPosting` JSON-LD

### 文章页数据来源

文章页通过 `BlogPostLayout.astro` 传入：

- `publishedTime` ← `date`
- `modifiedTime` ← `updatedDate`
- `author` ← `author`
- `tags` ← `tags`

如果文章未设置 `cover`，SEO 组件会自动回退到 `/og/<slug>.png`。

## OG 图片

位置：`src/pages/og/[...slug].png.ts`

技术栈：

- Satori 生成 SVG
- Sharp 转换为 PNG

构建行为：

- 每篇文章在静态构建时都会生成对应的 PNG 文件
- 默认尺寸 `1200 x 630`

### 字体

当前 OG 图片使用以下字体文件：

- `public/fonts/NotoSansSC-Bold.ttf`
- `public/fonts/NotoSansSC-Regular.ttf`

使用 `Noto Sans SC` 的原因是需要稳定支持中文标题和描述。

## RSS

位置：`src/pages/rss.xml.js`

行为：

- 当 `SITE_URL` 可用时，输出标准绝对链接 RSS
- 当 `SITE_URL` 不可用时，输出相对链接 RSS 作为降级方案

建议：

- 本地预览可以接受降级 RSS
- 正式部署前务必补齐 `SITE_URL`

## Sitemap

位置：`astro.config.mjs`

行为：

- 当站点 URL 存在时启用 `@astrojs/sitemap`
- 自动过滤 `/admin/`、`/posts/*` 和 `/page/1/`

## 验证方式

### 本地

```bash
npm run check
npm run build
```

如果你想验证完整 SEO 产物，构建时带上 `SITE_URL`：

```bash
SITE_URL=https://your-domain.com npm run build
```

然后检查：

- `dist/rss.xml`
- `dist/sitemap-index.xml`
- `dist/sitemap-0.xml`
- `dist/og/*.png`

### 在线工具

- Facebook Sharing Debugger
- LinkedIn Post Inspector
- Google Rich Results Test

## 自定义

### 修改 OG 样式

编辑 `src/pages/og/[...slug].png.ts`：

- `backgroundColor`
- `fontSize`
- `padding`
- `gap`
- 标签配色

### 自定义页面 SEO

如果你在自定义页面里手动使用 `SEO.astro`，至少保证：

- `title`
- `description`
- 公开页面建议提供可解析的 canonical URL

## 发布前清单

- [ ] 设置 `SITE_URL`
- [ ] 确认 `SITE_TITLE` / `SITE_DESCRIPTION` / `SITE_AUTHOR`
- [ ] 检查至少 3 篇文章的 OG 图片
- [ ] 检查 `dist/rss.xml` 是否为绝对链接
- [ ] 检查 sitemap 是否生成
- [ ] 用外部工具验证文章页结构化数据
