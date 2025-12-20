/**
 * Calculate reading time for a given text
 * Assuming average reading speed of 200 words per minute for English
 * and 400 characters per minute for Chinese/CJK
 */
export function getReadingTime(content: string): string {
    if (!content) return '1 min read';

    const wordsPerMinute = 200;
    const charsPerMinute = 400;

    // Count CJK characters
    const cjk = content.match(/[\u4e00-\u9fa5]/g) || [];
    const cjkCount = cjk.length;

    // Remove CJK characters and count words
    const cleanContent = content.replace(/[\u4e00-\u9fa5]/g, ' ');
    const words = cleanContent.trim().split(/\s+/);
    const wordCount = words.length;

    const readingTime = Math.ceil(wordCount / wordsPerMinute + cjkCount / charsPerMinute);

    return `${readingTime} min read`;
}
