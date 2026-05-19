import type { SiteConfig } from './types';

const ensureTrailingSlash = (value: string) => value.endsWith('/') ? value : `${value}/`;
const env = (key: string) => process.env[key]?.trim();

const siteUrl = ensureTrailingSlash(env('SITE_URL') || 'https://example.com/');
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
 * ⚠️ 使用前请修改以下配置：
 * 1. site - 你的实际域名
 * 2. title - 你的博客名称
 * 3. description - 博客描述
 * 4. author - 作者名称
 * 5. twitter/email - 社交信息（可选）
 * 6. navLinks - 导航链接
 * 7. socialLinks - 社交链接
 */
export const siteConfig: SiteConfig = {
    // ============================================
    // 基本信息 - 请根据需要修改
    // ============================================
    title,
    description,
    author,
    
    // ============================================
    // 站点 URL - 部署前必须修改！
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
