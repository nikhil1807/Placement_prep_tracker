import { Component, inject, input, output, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TrackerService } from '../../services/tracker.service';
import { Problem, Status, Difficulty, Category } from '../../models/dsa.models';

type FilterDifficulty = 'All' | Difficulty;
type FilterStatus = 'All' | Status;

@Component({
  selector: 'app-problem-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (topic()) {
      <div class="problem-list">
        <button class="back-btn" (click)="goBack()">← Back to {{ category() }}</button>

        <!-- Topic Header -->
        <div class="topic-header">
          <div class="topic-hero">
            <span class="topic-big-icon">{{ topic()!.icon }}</span>
            <div>
              <h2 class="topic-title">{{ topic()!.name }}</h2>
              <p class="topic-desc">{{ topic()!.description }}</p>
            </div>
          </div>
          <!-- Mini Progress Bar -->
          <div class="mini-progress-row">
            <div class="mini-progress-bar">
              <div class="mini-progress-fill" [style.width.%]="progressPct()"></div>
            </div>
            <span class="mini-progress-label">{{ stats().done }}/{{ stats().total }} solved ({{ progressPct() | number:'1.0-0' }}%)</span>
          </div>
          <!-- Difficulty Badges -->
          <div class="diff-badges">
            <span class="diff-badge easy">Easy {{ stats().easyDone }}/{{ stats().easy }}</span>
            <span class="diff-badge medium">Med {{ stats().mediumDone }}/{{ stats().medium }}</span>
            <span class="diff-badge hard">Hard {{ stats().hardDone }}/{{ stats().hard }}</span>
            <span class="diff-badge revisit">↩ Revisit {{ stats().revisit }}</span>
          </div>
        </div>

        <!-- Filters -->
        <div class="filters">
          <div class="filter-group">
            <span class="filter-label">Difficulty</span>
            <div class="filter-btns">
              @for (d of difficultyFilters; track d) {
                <button class="filter-btn" [class.active]="filterDiff() === d" (click)="filterDiff.set(d)">{{ d }}</button>
              }
            </div>
          </div>
          <div class="filter-group">
            <span class="filter-label">Status</span>
            <div class="filter-btns">
              @for (s of statusFilters; track s) {
                <button class="filter-btn" [class.active]="filterStatus() === s" (click)="filterStatus.set(s)">{{ statusLabel(s) }}</button>
              }
            </div>
          </div>
          <div class="filter-count">{{ filteredProblems().length }} problems</div>
        </div>

        <!-- Problem Table -->
        <div class="problems-table">
          <div class="table-header">
            <span class="col-status">Status</span>
            <span class="col-title">Problem</span>
            <span class="col-diff">Difficulty</span>
            <span class="col-actions">Actions</span>
          </div>
          @for (problem of filteredProblems(); track problem.id) {
            <div class="problem-row" [class]="'status-' + problem.status" [class.expanded]="expandedId() === problem.id">
              <!-- Status Toggle -->
              <div class="col-status">
                <button class="status-dot" [class]="problem.status" (click)="cycleStatus(problem)" [title]="statusLabel(problem.status)">
                  @if (problem.status === 'done') { ✓ }
                  @else if (problem.status === 'in-progress') { ● }
                  @else if (problem.status === 'revisit') { ↩ }
                  @else { ○ }
                </button>
              </div>

              <!-- Title -->
              <div class="col-title">
                <a [href]="problem.leetcodeUrl" target="_blank" class="problem-link">
                  {{ problem.title }}
                  <span class="ext-icon">↗</span>
                </a>
                @if (problem.notes) {
                  <span class="has-notes" title="Has notes">📝</span>
                }
              </div>

              <!-- Difficulty -->
              <div class="col-diff">
                <span class="diff-tag" [class]="problem.difficulty.toLowerCase()">{{ problem.difficulty }}</span>
              </div>

              <!-- Actions -->
              <div class="col-actions">
                <div class="action-btns">
                  <button class="action-btn done" [class.active]="problem.status === 'done'" (click)="setStatus(problem, 'done')" title="Mark Done">✓</button>
                  <button class="action-btn inprog" [class.active]="problem.status === 'in-progress'" (click)="setStatus(problem, 'in-progress')" title="In Progress">●</button>
                  <button class="action-btn revisit" [class.active]="problem.status === 'revisit'" (click)="setStatus(problem, 'revisit')" title="Revisit">↩</button>
                  <button class="action-btn notes" [class.active]="expandedId() === problem.id" (click)="toggleNotes(problem.id)" title="Notes">✎</button>
                </div>
              </div>

              <!-- Notes Drawer -->
              @if (expandedId() === problem.id) {
                <div class="notes-drawer">
                  <textarea
                    class="notes-input"
                    placeholder="Jot down your approach, time complexity, edge cases..."
                    [value]="problem.notes || ''"
                    (input)="onNotesChange(problem, $event)"
                    rows="4">
                  </textarea>
                  @if (problem.solvedAt) {
                    <p class="solved-at">Solved: {{ problem.solvedAt | date:'mediumDate' }}</p>
                  }
                </div>
              }
            </div>
          }

          @if (filteredProblems().length === 0) {
            <div class="empty-state">
              <span>No problems match the current filters.</span>
            </div>
          }
        </div>
      </div>
    }
  `,
  styles: [`
    .problem-list { padding: 2rem; max-width: 950px; margin: 0 auto; }
    .back-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.5rem 0.85rem;
      margin-bottom: 1.5rem;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--text-secondary);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.2s ease;
    }
    .back-btn:hover {
      border-color: var(--accent);
      color: var(--text-primary);
      background: var(--bg-hover);
      transform: translateY(-1px);
    }

    /* Topic Header */
    .topic-header { margin-bottom: 2rem; }
    .topic-hero { display: flex; align-items: center; gap: 1.25rem; margin-bottom: 1.25rem; }
    .topic-big-icon { font-size: 2.6rem; }
    .topic-title { font-size: 1.6rem; font-weight: 700; color: var(--text-primary); margin: 0 0 0.25rem; letter-spacing: -0.02em; }
    .topic-desc { font-size: 0.9rem; color: var(--text-secondary); margin: 0; }

    .mini-progress-row { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.85rem; }
    .mini-progress-bar { flex: 1; height: 6px; background: var(--bg-progress); border-radius: 99px; overflow: hidden; }
    .mini-progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent) 0%, var(--pink) 100%) !important; border-radius: 99px; transition: width 0.4s ease; }
    .mini-progress-label { font-size: 0.75rem; color: var(--text-muted); white-space: nowrap; font-family: 'JetBrains Mono', monospace; }

    .diff-badges { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .diff-badge { font-size: 0.72rem; padding: 0.25rem 0.65rem; border-radius: 8px; font-weight: 600; font-family: 'JetBrains Mono', monospace; border: 1px solid var(--border); }
    .diff-badge.easy { background: var(--green-subtle); color: var(--green); }
    .diff-badge.medium { background: var(--yellow-subtle); color: var(--yellow); }
    .diff-badge.hard { background: var(--red-subtle); color: var(--red); }
    .diff-badge.revisit { background: var(--purple-subtle); color: var(--purple); }

    /* Filters */
    .filters {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      padding: 0.75rem 1.25rem;
      background: var(--bg-card);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid var(--border);
      border-radius: 12px;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
    }
    .filter-group { display: flex; align-items: center; gap: 0.5rem; }
    .filter-label { font-size: 0.7rem; color: var(--text-muted); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; white-space: nowrap; }
    .filter-btns { display: flex; gap: 6px; }
    .filter-btn {
      padding: 0.3rem 0.85rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text-secondary);
      font-size: 0.75rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .filter-btn:hover { background: var(--bg-hover); color: var(--text-primary); }
    .filter-btn.active { background: var(--accent); color: #ffffff; border-color: var(--accent); box-shadow: 0 4px 12px var(--accent-subtle); }
    .filter-count { margin-left: auto; font-size: 0.75rem; color: var(--text-muted); font-family: 'JetBrains Mono', monospace; }

    /* Table */
    .problems-table { 
      border: 1px solid var(--border); 
      border-radius: 16px; 
      overflow: hidden; 
      background: var(--bg-card);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
    }
    .table-header {
      display: grid;
      grid-template-columns: 48px 1fr 90px 140px;
      padding: 0.9rem 1.25rem;
      background: var(--bg-table-head);
      border-bottom: 1px solid var(--border);
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text-muted);
    }
    .problem-row {
      display: grid;
      grid-template-columns: 48px 1fr 90px 140px;
      align-items: center;
      padding: 0.9rem 1.25rem;
      border-bottom: 1px solid var(--border);
      transition: all 0.2s ease;
      position: relative;
    }
    .problem-row:last-child { border-bottom: none; }
    .problem-row:hover { background: var(--bg-hover); }
    .problem-row.status-done { background: var(--green-row); }
    .problem-row.status-done:hover { background: var(--green-row-hover); }
    .problem-row.expanded { grid-template-columns: 48px 1fr 90px 140px; }
    .notes-drawer {
      grid-column: 1 / -1;
      padding: 0.85rem 0 0.25rem;
      border-top: 1px dashed var(--border);
      margin-top: 0.5rem;
    }

    /* Status dot */
    .status-dot {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 1.5px solid var(--border);
      background: transparent;
      cursor: pointer;
      font-size: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      color: var(--text-muted);
    }
    .status-dot:hover { transform: scale(1.1); border-color: var(--accent); }
    .status-dot.done { background: var(--green); border-color: var(--green); color: #ffffff; }
    .status-dot.in-progress { background: var(--yellow-subtle); border-color: var(--yellow); color: var(--yellow); }
    .status-dot.revisit { background: var(--purple-subtle); border-color: var(--purple); color: var(--purple); }

    /* Problem link */
    .col-title { display: flex; align-items: center; gap: 0.5rem; overflow: hidden; }
    .problem-link {
      font-size: 0.85rem;
      color: var(--text-primary);
      text-decoration: none;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: color 0.12s;
      font-weight: 600;
    }
    .problem-link:hover { color: var(--accent); }
    .ext-icon { font-size: 0.65rem; color: var(--text-muted); opacity: 0; transition: opacity 0.12s; }
    .problem-link:hover .ext-icon { opacity: 1; }
    .has-notes { font-size: 0.7rem; flex-shrink: 0; }

    /* Diff tag */
    .diff-tag { font-size: 0.72rem; padding: 0.2rem 0.55rem; border-radius: 6px; font-weight: 600; border: 1px solid transparent; }
    .diff-tag.easy { background: var(--green-subtle); color: var(--green); }
    .diff-tag.medium { background: var(--yellow-subtle); color: var(--yellow); }
    .diff-tag.hard { background: var(--red-subtle); color: var(--red); }

    /* Action buttons */
    .action-btns { display: flex; gap: 6px; align-items: center; }
    .action-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: transparent;
      cursor: pointer;
      font-size: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      transition: all 0.2s ease;
    }
    .action-btn:hover { background: var(--bg-hover); color: var(--text-primary); border-color: var(--accent); }
    .action-btn.done.active { background: var(--green); color: #ffffff; border-color: var(--green); }
    .action-btn.inprog.active { background: var(--yellow-subtle); color: var(--yellow); border-color: var(--yellow); }
    .action-btn.revisit.active { background: var(--purple-subtle); color: var(--purple); border-color: var(--purple); }
    .action-btn.notes.active { background: var(--accent-subtle); color: var(--accent); border-color: var(--accent); }

    /* Notes */
    .notes-input {
      width: 100%;
      background: var(--bg-input);
      border: 1px solid var(--border);
      border-radius: 10px;
      color: var(--text-primary);
      font-size: 0.85rem;
      font-family: 'JetBrains Mono', monospace;
      padding: 0.6rem 0.75rem;
      resize: vertical;
      outline: none;
      box-sizing: border-box;
      transition: all 0.2s;
    }
    .notes-input:focus { border-color: var(--accent); }
    .solved-at { font-size: 0.68rem; color: var(--text-muted); margin: 0.25rem 0 0; }

    .empty-state { text-align: center; padding: 3rem; color: var(--text-muted); font-size: 0.85rem; }
  `]
})
export class ProblemListComponent {
  private tracker = inject(TrackerService);
  private router = inject(Router);

  category = input.required<Category>();
  topicId = input.required<string>();
  back = output<void>();

  topic = computed(() => this.tracker.topics().find(t => t.id === this.topicId()));
  stats = computed(() => this.tracker.getTopicStats(this.topicId()));
  progressPct = computed(() => {
    const s = this.stats();
    return s.total > 0 ? (s.done / s.total) * 100 : 0;
  });

  filterDiff = signal<FilterDifficulty>('All');
  filterStatus = signal<FilterStatus>('All');
  expandedId = signal<string | null>(null);

  difficultyFilters: FilterDifficulty[] = ['All', 'Easy', 'Medium', 'Hard'];
  statusFilters: FilterStatus[] = ['All', 'todo', 'in-progress', 'done', 'revisit'];

  filteredProblems = computed(() => {
    const topic = this.topic();
    if (!topic) return [];
    return topic.problems.filter(p => {
      const diffOk = this.filterDiff() === 'All' || p.difficulty === this.filterDiff();
      const statOk = this.filterStatus() === 'All' || p.status === this.filterStatus();
      return diffOk && statOk;
    });
  });

  goBack() {
    this.router.navigate(['/category', this.category()]);
  }

  statusLabel(s: string): string {
    return { 'todo': 'Todo', 'in-progress': 'In Progress', 'done': 'Done', 'revisit': 'Revisit', 'All': 'All' }[s] ?? s;
  }

  cycleStatus(problem: Problem): void {
    const cycle: Status[] = ['todo', 'in-progress', 'done', 'revisit'];
    const next = cycle[(cycle.indexOf(problem.status) + 1) % cycle.length];
    this.tracker.updateProblemStatus(this.topicId(), problem.id, next);
  }

  setStatus(problem: Problem, status: Status): void {
    const next = problem.status === status ? 'todo' : status;
    this.tracker.updateProblemStatus(this.topicId(), problem.id, next);
  }

  toggleNotes(id: string): void {
    this.expandedId.set(this.expandedId() === id ? null : id);
  }

  onNotesChange(problem: Problem, event: Event): void {
    const notes = (event.target as HTMLTextAreaElement).value;
    this.tracker.updateProblemNotes(this.topicId(), problem.id, notes);
  }
}
