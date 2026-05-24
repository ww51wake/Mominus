import { getCollection } from 'astro:content';
import type { SearchDocument } from '../types';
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

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function createExcerptTitle(content: string, maxLength = 48) {
  if (!content) return '未命名内容';
  const normalized = content.replace(/\s+/g, ' ').trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength).trimEnd()}...`;
}

export async function GET() {
  const posts = getSortedPosts(await getCollection('blog'));
  const notes = (await getCollection('notes'))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const pages = await getCollection('pages');

  const searchIndex: SearchDocument[] = [
    ...posts.map((post) => ({
      id: `post:${post.id}`,
      title: post.data.title,
      description: post.data.description ?? '',
      tags: post.data.tags,
      body: stripMarkdown(post.body ?? ''),
      url: `/blog/${post.id}`,
      kind: 'post' as const,
    })),
    ...notes.map((note) => {
      const body = stripMarkdown(note.body ?? '');

      return {
        id: `note:${note.id}`,
        title: createExcerptTitle(body),
        description: formatDate(note.data.date),
        tags: [],
        body,
        url: `/notes#${note.id}`,
        kind: 'note' as const,
      };
    }),
    ...pages.map((page) => ({
      id: `page:${page.id}`,
      title: page.data.title,
      description: page.data.description ?? '',
      tags: [],
      body: stripMarkdown(page.body ?? ''),
      url: page.id === 'about' ? '/about' : `/${page.id}`,
      kind: 'page' as const,
    })),
  ];

  return new Response(JSON.stringify(searchIndex), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
