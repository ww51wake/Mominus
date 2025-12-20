import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import satori from 'satori';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { siteConfig } from '../../config';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({
    params: { slug: post.slug },
  }));
}

export const GET: APIRoute = async ({ params }) => {
  const { slug } = params;
  
  if (!slug) {
    return new Response('Not found', { status: 404 });
  }

  // Get the blog post
  const post = await getEntry('blog', slug);
  
  if (!post) {
    return new Response('Post not found', { status: 404 });
  }

  // Load fonts - Use Noto Sans SC for Chinese support
  const notoSansBold = await readFile('./public/fonts/NotoSansSC-Bold.ttf');
  const notoSansRegular = await readFile('./public/fonts/NotoSansSC-Regular.ttf');

  // Generate SVG using Satori
  const svg = await satori(
    // @ts-ignore - Satori uses a React-like JSX structure
    {
      type: 'div',
      props: {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundColor: '#fff',
          padding: '80px',
          fontFamily: 'Noto Sans SC',
        },
        children: [
          // Header with site name
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      backgroundColor: '#F26B3A',
                    },
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '28px',
                      fontWeight: 700,
                      color: '#111',
                    },
                    children: siteConfig.title,
                  },
                },
              ],
            },
          },
          
          // Main content area
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                flex: 1,
                justifyContent: 'center',
                width: '100%',
              },
              children: [
                // Post title
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '64px',
                      fontWeight: 700,
                      lineHeight: 1.2,
                      color: '#111',
                      maxWidth: '900px',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    },
                    children: post.data.title,
                  },
                },
                
                // Description
                post.data.description && {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '28px',
                      color: '#666',
                      maxWidth: '900px',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    },
                    children: post.data.description,
                  },
                },
                
                // Tags
                post.data.tags && post.data.tags.length > 0 && {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      gap: '12px',
                      flexWrap: 'wrap',
                    },
                    children: post.data.tags.slice(0, 4).map((tag: string) => ({
                      type: 'div',
                      props: {
                        style: {
                          backgroundColor: '#F26B3A',
                          color: '#fff',
                          padding: '8px 20px',
                          borderRadius: '999px',
                          fontSize: '20px',
                          fontWeight: 600,
                        },
                        children: `# ${tag}`,
                      },
                    })),
                  },
                },
              ].filter(Boolean),
            },
          },
          
          // Footer with date
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                alignItems: 'center',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '24px',
                      color: '#999',
                    },
                    children: new Date(post.data.date).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    }),
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '24px',
                      color: '#F26B3A',
                      fontWeight: 700,
                    },
                    children: siteConfig.author,
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Noto Sans SC',
          data: notoSansBold,
          weight: 700,
          style: 'normal',
        },
        {
          name: 'Noto Sans SC',
          data: notoSansRegular,
          weight: 400,
          style: 'normal',
        },
      ],
    }
  );

  // Convert SVG to PNG
  const pngBuffer = await sharp(Buffer.from(svg))
    .png()
    .toBuffer();

  return new Response(pngBuffer as unknown as BodyInit, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
