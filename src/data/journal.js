/**
 * Journal posts source of truth.
 * Intentionally empty until real posts are written by the owner.
 * Zero placeholder stories are included in production output.
 */

export const JOURNAL_CATEGORIES = ['All', 'Engineering', 'Design', 'Process'];

/**
 * Template structure for adding a new journal post.
 * Copy this object into `journalPosts` below and fill with real content.
 */
export const JOURNAL_POST_TEMPLATE = {
  slug: 'your-post-slug',
  title: 'Post title',
  category: 'Process',
  publishedAt: 'YYYY-MM-DD',
  readingTimeMinutes: 3,
  excerpt: 'A short factual summary of what this post covers.',
  content: [
    'Opening paragraph.',
    'Second paragraph.',
  ],
};

/**
 * Published journal posts (add real entries following JOURNAL_POST_TEMPLATE).
 */
export const journalPosts = [];

/**
 * Estimate reading time in minutes from plain text or paragraph array.
 */
export function estimateReadingTime(input, wordsPerMinute = 200) {
  const text = Array.isArray(input) ? input.join(' ') : String(input || '');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export default journalPosts;
