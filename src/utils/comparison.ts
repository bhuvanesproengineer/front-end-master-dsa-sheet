import { Difficulty } from '../types';

export const DIFF_STYLES: Record<Difficulty, { color: string; bg: string }> = {
  Easy: { color: '#3ecf8e', bg: 'rgba(62, 207, 142, 0.12)' },
  Medium: { color: '#e3b341', bg: 'rgba(227, 179, 65, 0.12)' },
  Hard: { color: '#f0616d', bg: 'rgba(240, 97, 109, 0.12)' },
};

export function getProblemTitle(problem: any): string {
  return problem.name || problem.question_title || 'Untitled Problem';
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/\s*-\s*/g, ' ')
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function getLeetCodeUrl(problem: any): string {
  const directLink = problem.leetcode_url || problem.lc_link;
  if (directLink && typeof directLink === 'string' && directLink.trim() !== '' && directLink !== '#') {
    return directLink.trim();
  }
  const title = getProblemTitle(problem);
  if (title && title !== 'Untitled Problem') {
    return `https://leetcode.com/problems/${slugify(title)}/`;
  }
  return '#';
}
