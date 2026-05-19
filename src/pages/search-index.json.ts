import { getCollection } from 'astro:content';
import { getSortedPosts } from '../utils/post';

function stripMarkdown(content: string) {
  if (!content) return '';
  return content
    // Remove headers
    .replace(/^#{1,6}\s+/gm, '')
    // Remove images
    .replace(/!\[(.*?)\]\(.*?\)/g, '$1')
    // Remove links
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    // Remove emphasis
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    // Remove blockquotes
    .replace(/^\s*>\s+/gm, '')
    // Remove lists
    .replace(/^\s*[-+*]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    // Remove horizontal rules
    .replace(/^\s*[-*_]{3,}\s*$/gm, '')
    // Remove HTML tags
    .replace(/<[^>]*>/g, '')
    // Collapse whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

export async function GET() {
  const posts = getSortedPosts(await getCollection('blog'));
  
  const searchIndex = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description ?? '',
    tags: post.data.tags,
    slug: post.slug,
    body: stripMarkdown(post.body), // Clean markdown content
  }));

  return new Response(JSON.stringify(searchIndex), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
