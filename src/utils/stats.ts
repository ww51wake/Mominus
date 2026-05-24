import { getCollection } from 'astro:content';

export async function getSiteStats() {
  const posts = await getCollection('blog');
  const notes = await getCollection('notes');
  
  const publishedPosts = posts.filter(post => !post.data.draft);
  
  // Simple word count estimation (Chinese = 1, English word = 1)
  const getWordCount = (content: string) => {
    // Remove markdown syntax roughly
    const plainText = content
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // links
      .replace(/[#*`]/g, '') // basic markers
      .replace(/\n/g, ' '); 
    
    return plainText.length;
  };

  const totalWords = publishedPosts.reduce((acc, post) => {
    return acc + getWordCount(post.body ?? '');
  }, 0);

  return {
    postCount: publishedPosts.length,
    noteCount: notes.length,
    wordCount: totalWords,
    lastUpdate: new Date().toLocaleDateString('zh-CN'),
    status: 'Operational 🟢'
  };
}
