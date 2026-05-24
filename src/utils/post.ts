import type { CollectionEntry } from 'astro:content';

/**
 * Get sorted posts: pinned first, then by date desc, filter out drafts
 */
export function getSortedPosts(posts: CollectionEntry<'blog'>[]) {
    return posts
        .filter(post => !post.data.draft)
        .sort((a, b) => {
            // 置顶文章优先
            if (a.data.pinned && !b.data.pinned) return -1;
            if (!a.data.pinned && b.data.pinned) return 1;
            // 同为置顶或同为非置顶，按日期倒序
            return b.data.date.valueOf() - a.data.date.valueOf();
        });
}

/**
 * Group posts by year
 */
export function getPostsByYear(posts: CollectionEntry<'blog'>[]) {
    const sortedPosts = getSortedPosts(posts);
    return sortedPosts.reduce((acc, post) => {
        const year = post.data.date.getFullYear();
        if (!acc[year]) acc[year] = [];
        acc[year].push(post);
        return acc;
    }, {} as Record<number, CollectionEntry<'blog'>[]>);
}

/**
 * Get unique tags with counts
 */
export function getUniqueTags(posts: CollectionEntry<'blog'>[]) {
    const sortedPosts = getSortedPosts(posts);
    const allTags = sortedPosts.reduce((acc, post) => {
        post.data.tags?.forEach((tag: string) => {
            if (!acc[tag]) acc[tag] = 0;
            acc[tag]++;
        });
        return acc;
    }, {} as Record<string, number>);

    return Object.entries(allTags).sort(([a], [b]) => a.localeCompare(b));
}
