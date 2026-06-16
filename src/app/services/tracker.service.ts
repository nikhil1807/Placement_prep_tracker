import { Injectable, signal, computed } from '@angular/core';
import { Topic, Problem, Status, TopicStats, Category, CategoryStats } from '../models/dsa.models';
import { DSA_DATA } from '../data/dsa-problems.data';
import { SYSTEM_DESIGN_DATA } from '../data/system-design-problems.data';
import { DBMS_SQL_DATA } from '../data/dbms-sql-problems.data';
import { ANGULAR_DATA } from '../data/angular-problems.data';
import { JAVASCRIPT_TYPESCRIPT_DATA } from '../data/javascript-typescript-problems.data';
import { PYTHON_DATA } from '../data/python-problems.data';

const STORAGE_KEY = 'dsa-tracker-state';

const ALL_DATA = [
  ...DSA_DATA,
  ...SYSTEM_DESIGN_DATA,
  ...DBMS_SQL_DATA,
  ...ANGULAR_DATA,
  ...JAVASCRIPT_TYPESCRIPT_DATA,
  ...PYTHON_DATA
];

@Injectable({ providedIn: 'root' })
export class TrackerService {
  private _topics = signal<Topic[]>(this.loadFromStorage());

  readonly topics = this._topics.asReadonly();

  readonly overallStats = computed(() => {
    const topics = this._topics();
    let total = 0, done = 0, inProgress = 0, revisit = 0;
    let easy = 0, medium = 0, hard = 0;
    let easyDone = 0, mediumDone = 0, hardDone = 0;
    for (const t of topics) {
      for (const p of t.problems) {
        total++;
        if (p.status === 'done') done++;
        if (p.status === 'in-progress') inProgress++;
        if (p.status === 'revisit') revisit++;
        if (p.difficulty === 'Easy') { easy++; if (p.status === 'done') easyDone++; }
        if (p.difficulty === 'Medium') { medium++; if (p.status === 'done') mediumDone++; }
        if (p.difficulty === 'Hard') { hard++; if (p.status === 'done') hardDone++; }
      }
    }
    return { total, done, inProgress, revisit, easy, medium, hard, easyDone, mediumDone, hardDone };
  });

  getTopicStats(topicId: string): TopicStats {
    const topic = this._topics().find(t => t.id === topicId);
    if (!topic) return { topicId, total: 0, done: 0, inProgress: 0, revisit: 0, easy: 0, medium: 0, hard: 0, easyDone: 0, mediumDone: 0, hardDone: 0 };
    let total = 0, done = 0, inProgress = 0, revisit = 0;
    let easy = 0, medium = 0, hard = 0, easyDone = 0, mediumDone = 0, hardDone = 0;
    for (const p of topic.problems) {
      total++;
      if (p.status === 'done') done++;
      if (p.status === 'in-progress') inProgress++;
      if (p.status === 'revisit') revisit++;
      if (p.difficulty === 'Easy') { easy++; if (p.status === 'done') easyDone++; }
      if (p.difficulty === 'Medium') { medium++; if (p.status === 'done') mediumDone++; }
      if (p.difficulty === 'Hard') { hard++; if (p.status === 'done') hardDone++; }
    }
    return { topicId, total, done, inProgress, revisit, easy, medium, hard, easyDone, mediumDone, hardDone };
  }

  updateProblemStatus(topicId: string, problemId: string, status: Status): void {
    this._topics.update(topics =>
      topics.map(t =>
        t.id !== topicId ? t : {
          ...t,
          problems: t.problems.map(p =>
            p.id !== problemId ? p : {
              ...p,
              status,
              solvedAt: status === 'done' ? new Date().toISOString() : p.solvedAt
            }
          )
        }
      )
    );
    this.saveToStorage();
  }

  updateProblemNotes(topicId: string, problemId: string, notes: string): void {
    this._topics.update(topics =>
      topics.map(t =>
        t.id !== topicId ? t : {
          ...t,
          problems: t.problems.map(p =>
            p.id !== problemId ? p : { ...p, notes }
          )
        }
      )
    );
    this.saveToStorage();
  }

  resetAll(): void {
    this._topics.set(ALL_DATA.map(t => ({
      ...t,
      problems: t.problems.map(p => ({ ...p, status: 'todo' as Status, notes: '', solvedAt: undefined }))
    })));
    this.saveToStorage();
  }

  getCategoryStats(category: Category): CategoryStats {
    const topics = this._topics().filter(t => t.category === category);
    let total = 0, done = 0, inProgress = 0, revisit = 0;
    for (const topic of topics) {
      for (const problem of topic.problems) {
        total++;
        if (problem.status === 'done') done++;
        if (problem.status === 'in-progress') inProgress++;
        if (problem.status === 'revisit') revisit++;
      }
    }
    return {
      category,
      total,
      done,
      inProgress,
      revisit,
      percentage: total > 0 ? (done / total) * 100 : 0
    };
  }

  getAllCategoryStats(): CategoryStats[] {
    const categories: Category[] = ['DSA', 'System Design', 'DBMS/SQL', 'Angular', 'JavaScript/TypeScript', 'Python'];
    return categories.map(cat => this.getCategoryStats(cat));
  }

  getTopicsByCategory(category: Category): Topic[] {
    return this._topics().filter(t => t.category === category);
  }

  getCategoryDetailStats(category: Category) {
    const topics = this.getTopicsByCategory(category);
    let total = 0, done = 0, inProgress = 0, revisit = 0;
    let easy = 0, medium = 0, hard = 0;
    let easyDone = 0, mediumDone = 0, hardDone = 0;
    for (const t of topics) {
      for (const p of t.problems) {
        total++;
        if (p.status === 'done') done++;
        if (p.status === 'in-progress') inProgress++;
        if (p.status === 'revisit') revisit++;
        if (p.difficulty === 'Easy') { easy++; if (p.status === 'done') easyDone++; }
        if (p.difficulty === 'Medium') { medium++; if (p.status === 'done') mediumDone++; }
        if (p.difficulty === 'Hard') { hard++; if (p.status === 'done') hardDone++; }
      }
    }
    return { total, done, inProgress, revisit, easy, medium, hard, easyDone, mediumDone, hardDone };
  }

  private loadFromStorage(): Topic[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved: Record<string, Record<string, { status: Status; notes?: string; solvedAt?: string }>> = JSON.parse(raw);
        return ALL_DATA.map(topic => ({
          ...topic,
          problems: topic.problems.map(problem => ({
            ...problem,
            ...(saved[topic.id]?.[problem.id] || {})
          }))
        }));
      }
    } catch { /* ignore */ }
    return ALL_DATA;
  }

  private saveToStorage(): void {
    const state: Record<string, Record<string, { status: Status; notes?: string; solvedAt?: string }>> = {};
    for (const topic of this._topics()) {
      state[topic.id] = {};
      for (const problem of topic.problems) {
        if (problem.status !== 'todo' || problem.notes) {
          state[topic.id][problem.id] = {
            status: problem.status,
            ...(problem.notes ? { notes: problem.notes } : {}),
            ...(problem.solvedAt ? { solvedAt: problem.solvedAt } : {})
          };
        }
      }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}
