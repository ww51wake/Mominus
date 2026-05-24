// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import {
    transformerNotationDiff,
    transformerNotationHighlight,
    transformerNotationWordHighlight,
    transformerNotationFocus,
    transformerNotationErrorLevel,
    transformerMetaHighlight,
    transformerMetaWordHighlight,
} from '@shikijs/transformers';
import rehypeCodeTitle from './src/utils/rehype-code-title.mjs';
import { transformerCodeTitle } from './src/utils/shiki-transformer-title.mjs';

/** @param {string} value */
const ensureTrailingSlash = (value) => value.endsWith('/') ? value : `${value}/`;
const PLACEHOLDER_HOSTS = new Set(['example.com', 'your-domain.com']);
const SITE_ENV_KEYS = [
    'SITE_URL',
    'URL',
    'DEPLOY_PRIME_URL',
    'CF_PAGES_URL',
    'VERCEL_PROJECT_PRODUCTION_URL',
    'VERCEL_URL',
];

/** @param {string | undefined} value */
const normalizeSiteUrl = (value) => {
    if (!value) return undefined;

    const trimmed = value.trim();
    if (!trimmed) return undefined;

    const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)
        ? trimmed
        : `https://${trimmed.replace(/^\/\//, '')}`;

    try {
        const url = new URL(ensureTrailingSlash(candidate));

        if (PLACEHOLDER_HOSTS.has(url.hostname.toLowerCase())) {
            return undefined;
        }

        return url.toString();
    } catch {
        return undefined;
    }
};

const site = SITE_ENV_KEYS
    .map((key) => normalizeSiteUrl(process.env[key]))
    .find(Boolean);
const isBuildCommand = process.argv.includes('build');

if (!site && isBuildCommand) {
    console.warn(
        '[mominus] Missing site URL. Set SITE_URL (preferred) or a platform URL variable to enable sitemap, canonical URLs, and absolute RSS/OG links.'
    );
}
/** @param {string} page */
const shouldIncludeInSitemap = (page) => {
    const pathname = new URL(page).pathname;

    if (pathname === '/page/1/' || pathname === '/admin/' || pathname === '/posts/') {
        return false;
    }

    return !pathname.startsWith('/posts/');
};

// https://astro.build/config
export default defineConfig({
    ...(site ? { site } : {}),
    integrations: [
        react(),
        mdx(),
        ...(site ? [sitemap({
            filter: shouldIncludeInSitemap,
        })] : [])
    ],
    vite: {
        plugins: [tailwindcss()],
    },
    markdown: {
        // Rehype 插件 - 在 HTML 生成后运行（更可靠）
        rehypePlugins: [
            rehypeCodeTitle, // 支持代码块文件名显示
        ],
        shikiConfig: {
            // 主题配置 - 支持亮/暗模式
            themes: {
                light: 'github-light',
                dark: 'github-dark-dimmed',
            },
            // 默认语言
            defaultColor: 'dark',
            // 自动换行
            wrap: true,
            // 转换器 - 启用所有高级功能
            transformers: [
                transformerCodeTitle(), // 保留文件名信息（必须放在第一个）
                transformerNotationDiff(), // 支持 [!code ++] 和 [!code --] 语法
                transformerNotationHighlight(), // 支持 [!code highlight] 语法
                transformerNotationWordHighlight(), // 支持 [!code word:xxx] 语法
                transformerNotationFocus(), // 支持 [!code focus] 语法
                transformerNotationErrorLevel(), // 支持 [!code error] 和 [!code warning] 语法
                transformerMetaHighlight(), // 支持元数据高亮 {1,3-5}
                transformerMetaWordHighlight(), // 支持元数据词高亮 /word/
            ],
        }
    },
    prefetch: true,
    image: {
        service: {
            entrypoint: 'astro/assets/services/sharp'
        }
    }
});
