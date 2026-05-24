/**
 * 导航链接类型
 */
export interface NavLink {
    href: string;
    label: string;
}

/**
 * 社交链接类型
 */
export interface SocialLink {
    href: string;
    label: string;
    icon?: string;
}

/**
 * UI 文本配置类型
 */
export interface UIConfig {
    recentPosts: string;
    archive: string;
    tags: string;
    about: string;
    viewAll: string;
    pageNotFound: string;
    backToHome: string;
}

/**
 * 站点配置类型
 */
export interface SiteConfig {
    /** 站点标题 */
    title: string;
    /** 站点描述 */
    description: string;
    /** 作者名称 */
    author: string;
    /** 站点 URL（必须以 / 结尾） */
    site?: string;
    /** Twitter 用户名（可选） */
    twitter?: string;
    /** 联系邮箱（可选） */
    email?: string;
    /** 导航链接 */
    navLinks: NavLink[];
    /** 社交链接 */
    socialLinks: SocialLink[];
    /** UI 文本配置 */
    ui: UIConfig;
    /** 每页文章数 */
    postsPerPage: number;
    /** 作者当前状态 */
    status: {
        emoji: string;
        message: string;
    };
}

/**
 * 搜索文档类型
 */
export type SearchDocumentKind = 'post' | 'note' | 'page';

export interface SearchDocument {
    id: string;
    title: string;
    description: string;
    body: string;
    url: string;
    kind: SearchDocumentKind;
    tags: string[];
}
