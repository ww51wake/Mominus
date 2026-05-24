import type { SiteConfig } from './types';

const ensureTrailingSlash = (value: string) => value.endsWith('/') ? value : `${value}/`;
const env = (key: string) => process.env[key]?.trim();
const PLACEHOLDER_HOSTS = new Set(['example.com', 'your-domain.com']);
const SITE_ENV_KEYS = [
    'SITE_URL',
    'URL',
    'DEPLOY_PRIME_URL',
    'CF_PAGES_URL',
    'VERCEL_PROJECT_PRODUCTION_URL',
    'VERCEL_URL',
];

const normalizeSiteUrl = (value?: string) => {
    if (!value) return undefined;

    const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(value)
        ? value
        : `https://${value.replace(/^\/\//, '')}`;

    try {
        const url = new URL(candidate);

        if (PLACEHOLDER_HOSTS.has(url.hostname.toLowerCase())) {
            return undefined;
        }

        return ensureTrailingSlash(url.toString());
    } catch {
        return undefined;
    }
};

const siteUrl = SITE_ENV_KEYS
    .map((key) => normalizeSiteUrl(env(key)))
    .find((value): value is string => Boolean(value));

const title = env('SITE_TITLE') || 'Mominus';
const description = env('SITE_DESCRIPTION') || '捕捉灵感的瞬间，照亮思想的深度。';
const author = env('SITE_AUTHOR') || title;
const twitterHandle = env('TWITTER_HANDLE');
const githubUrl = env('GITHUB_URL');
const twitterProfileUrl = twitterHandle
    ? `https://twitter.com/${twitterHandle.replace(/^@/, '')}`
    : undefined;

/**
 * 站点配置
 *
 * 约束：
 * 1. 基础信息优先从环境变量读取，参考 `.env.example`
 * 2. 生产环境建议始终提供 `SITE_URL`
 * 3. 未提供 `SITE_URL` 时，站点仍可构建，但 sitemap、绝对 canonical 与绝对 RSS/OG 链接会降级
 */
export const siteConfig: SiteConfig = {
    // ============================================
    // 基本信息 - 请根据需要修改
    // ============================================
    title,
    description,
    author,
    
    // ============================================
    // 站点 URL - 推荐通过 SITE_URL / 平台环境变量提供
    // ============================================
    site: siteUrl,
    
    // ============================================
    // 社交信息（可选）
    // ============================================
    twitter: twitterHandle,
    email: env('CONTACT_EMAIL'),
    
    // ============================================
    // 导航链接
    // ============================================
    navLinks: [
        { href: '/', label: '首页' },
        { href: '/archived', label: '归档' },
        { href: '/tags', label: '标签' },
        { href: '/about', label: '关于' },
    ],
    
    // ============================================
    // 社交链接
    // ============================================
    socialLinks: [
        ...(githubUrl ? [{ href: githubUrl, label: 'GitHub' }] : []),
        ...(twitterProfileUrl ? [{ href: twitterProfileUrl, label: 'Twitter' }] : []),
        { href: '/rss.xml', label: 'RSS' },
    ],
    
    // ============================================
    // UI 文本（支持国际化）
    // ============================================
    ui: {
        recentPosts: '最新文章',
        archive: '文章归档',
        tags: '标签',
        about: '关于我',
        viewAll: '查看所有文章 →',
        pageNotFound: '页面未找到',
        backToHome: '返回首页',
    },
    
    // ============================================
    // 分页配置
    // ============================================
    postsPerPage: 6,

    // 作者状态
    status: {
        emoji: '☕',
        message: 'Coding & Thinking',
    },
};
