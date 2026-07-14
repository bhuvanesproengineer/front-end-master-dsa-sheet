export type TabType = 'neetcode' | 'common' | 'striver' | 'only-neetcode' | 'only-striver';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface User {
  id: number;
  username: string;
  email: string;
  created_at?: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface NeetCodeProblem {
  id: number;
  name: string;
  difficulty: Difficulty;
  category: string;
  slug: string;
  leetcode_url: string;
  neetcode_url: string;
  completed?: boolean;
  isCommon?: boolean;
  sources?: string[];
  isLeetcodeAvailable?: boolean;
}

export interface StriverProblem {
  id: string;
  question_title: string;
  difficulty: Difficulty;
  lc_link: string | null;
  yt_link: string | null;
  editorial_link: string | null;
  plus_link: string | null;
  company_tags: string | null;
  topic: string | null;
  step: number;
  substep: number;
  step_title: string;
  sub_step_title: string;
  completed?: boolean;
  isCommon?: boolean;
  sources?: string[];
  isLeetcodeAvailable?: boolean;
}

export interface CommonProblem {
  id: number | string;
  name: string;
  question_title: string;
  difficulty: Difficulty;
  category: string;
  leetcode_url: string;
  lc_link: string;
  neetcode_url: string;
  yt_link?: string | null;
  editorial_link?: string | null;
  plus_link?: string | null;
  completed?: boolean;
  sources: string[];
  isLeetcodeAvailable?: boolean;
}

export type UnifiedProblem = NeetCodeProblem | StriverProblem | CommonProblem;

export interface TabMetric {
  total: number;
  completed: number;
}

export interface DashboardStats {
  neetcode: TabMetric;
  common: TabMetric;
  striver: TabMetric;
  onlyNeetcode: TabMetric;
  onlyStriver: TabMetric;
}

export interface ProgressToggleResponse {
  success: boolean;
  problem_url: string;
  completed: boolean;
}
