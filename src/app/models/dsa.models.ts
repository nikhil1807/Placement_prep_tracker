export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Status = 'todo' | 'in-progress' | 'done' | 'revisit';
export type Category = 'DSA' | 'System Design' | 'AI Engineering' | 'DBMS/SQL' | 'Angular' | 'JavaScript/TypeScript' | 'Python' | 'DevOps & CI/CD';

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  leetcodeUrl: string;
  status: Status;
  notes?: string;
  solvedAt?: string;
  tags?: string[];
}

export type TopicSubType = 'learning' | 'practice';

export interface Topic {
  id: string;
  name: string;
  icon: string;
  description: string;
  order: number;
  category: Category;
  subType?: TopicSubType;
  problems: Problem[];
}

export interface TrackerState {
  topics: Topic[];
  lastUpdated: string;
}

export interface TopicStats {
  topicId: string;
  total: number;
  done: number;
  inProgress: number;
  revisit: number;
  easy: number;
  medium: number;
  hard: number;
  easyDone: number;
  mediumDone: number;
  hardDone: number;
}

export interface CategoryStats {
  category: Category;
  total: number;
  done: number;
  inProgress: number;
  revisit: number;
  percentage: number;
}
