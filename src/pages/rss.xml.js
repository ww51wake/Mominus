import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config';
import { getSortedPosts } from '../utils/post';

export async function GET(context) {
    const posts = await getCollection('blog');
    const sortedPosts = getSortedPosts(posts);

    return rss({
        title: siteConfig.title,
        description: siteConfig.description,
        site: context.site ?? siteConfig.site,
        items: sortedPosts.map((post) => ({
            title: post.data.title,
            pubDate: post.data.date,
            description: post.data.description,
            link: `/blog/${post.slug}/`,
        })),
        customData: `<language>zh-cn</language>`,
    });
}
