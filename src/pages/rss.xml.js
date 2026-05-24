import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config';
import { getSortedPosts } from '../utils/post';

const escapeXml = (value = '') => value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const renderRelativeFeed = (posts) => {
    const items = posts.map((post) => {
        const link = encodeURI(`/blog/${post.id}/`);
        const description = post.data.description ? `<description>${escapeXml(post.data.description)}</description>` : '';

        return `<item><title>${escapeXml(post.data.title)}</title><link>${link}</link><guid isPermaLink="false">${link}</guid>${description}<pubDate>${post.data.date.toUTCString()}</pubDate></item>`;
    }).join('');

    return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(siteConfig.title)}</title><description>${escapeXml(siteConfig.description)}</description><link>/</link><language>zh-cn</language>${items}</channel></rss>`;
};

export async function GET(context) {
    const posts = await getCollection('blog');
    const sortedPosts = getSortedPosts(posts);
    const site = context.site ?? siteConfig.site;

    if (!site) {
        return new Response(renderRelativeFeed(sortedPosts), {
            headers: {
                'Content-Type': 'application/xml',
            },
        });
    }

    return rss({
        title: siteConfig.title,
        description: siteConfig.description,
        site,
        items: sortedPosts.map((post) => ({
            title: post.data.title,
            pubDate: post.data.date,
            description: post.data.description,
            link: `/blog/${post.id}/`,
        })),
        customData: `<language>zh-cn</language>`,
    });
}
