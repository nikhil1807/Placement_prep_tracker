import { Component, inject, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrackerService } from '../../services/tracker.service';
import { Category } from '../../models/dsa.models';

@Component({
  selector: 'app-category-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="category-dashboard">
      <div class="dashboard-header">
        <h1 class="dashboard-title">Interview Prep Dashboard</h1>
        <p class="dashboard-subtitle">Master all topics for senior software engineer interviews</p>
      </div>

      <div class="stats-overview">
        <div class="stat-box total">
          <div class="stat-info">
            <span class="stat-label">Overall Progress</span>
            <span class="stat-value">{{ overallStats().done }} / {{ overallStats().total }}</span>
          </div>
          <div class="stat-visual">
            <div class="stat-bar">
              <div class="stat-fill" [style.width.%]="overallStats().total > 0 ? (overallStats().done / overallStats().total * 100) : 0"></div>
            </div>
            <span class="stat-percentage">{{ overallStats().total > 0 ? (overallStats().done / overallStats().total * 100 | number:'1.0-0') : 0 }}% Complete</span>
          </div>
        </div>
        
        <div class="breakdown-grid">
          <div class="mini-stat done">
            <span class="ms-label">Solved</span>
            <span class="ms-value">{{ overallStats().done }}</span>
          </div>
          <div class="mini-stat inprog">
            <span class="ms-label">InProgress</span>
            <span class="ms-value">{{ overallStats().inProgress }}</span>
          </div>
          <div class="mini-stat revisit">
            <span class="ms-label">Revisit</span>
            <span class="ms-value">{{ overallStats().revisit }}</span>
          </div>
          <div class="mini-stat pending">
            <span class="ms-label">Pending</span>
            <span class="ms-value">{{ overallStats().total - overallStats().done - overallStats().inProgress - overallStats().revisit }}</span>
          </div>
        </div>
      </div>

      <div class="categories-grid">
        @for (category of categoryStats(); track category.category) {
          <div class="category-card" [class.completed]="category.percentage === 100" (click)="categorySelected.emit(category.category)">
            <div class="card-bg-icon">{{ getCategoryIcon(category.category) }}</div>
            <div class="card-content">
              <div class="card-header">
                <h3 class="category-name">{{ category.category }}</h3>
                <span class="category-count">{{ category.total }} Problems</span>
              </div>

              <div class="category-progress">
                <div class="progress-info">
                  <span class="progress-pct">{{ category.percentage | number:'1.0-0' }}%</span>
                  <span class="progress-count">{{ category.done }}/{{ category.total }}</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" [style.width.%]="category.percentage"></div>
                </div>
              </div>

              <div class="status-tags">
                <span class="tag done" *ngIf="category.done > 0">{{ category.done }} Done</span>
                <span class="tag inprog" *ngIf="category.inProgress > 0">{{ category.inProgress }} active</span>
                <span class="tag revisit" *ngIf="category.revisit > 0">{{ category.revisit }} revisit</span>
              </div>

              <div class="card-footer">
                <span class="explore-text">Master Topic</span>
                <span class="explore-arrow">→</span>
              </div>
            </div>
          </div>
        }
      </div>

      <div class="dashboard-footer">
        <button class="reset-btn" (click)="onReset($event)">↺ Reset All Progress</button>
      </div>
    </div>
  `,
  styles: [`
    .category-dashboard {
      padding: 3rem 2rem;
      max-width: 1400px;
      margin: 0 auto;
      min-height: 100vh;
      background: radial-gradient(circle at top right, var(--accent-subtle), transparent 400px),
                  radial-gradient(circle at bottom left, var(--green-subtle), transparent 400px);
    }
    .dashboard-header {
      margin-bottom: 3.5rem;
      text-align: center;
    }
    .dashboard-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--text-primary);
      margin: 0 0 0.75rem;
      letter-spacing: -0.05em;
      background: linear-gradient(to right, var(--text-primary), var(--accent));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .dashboard-subtitle {
      font-size: 1.1rem;
      color: var(--text-muted);
      max-width: 600px;
      margin: 0 auto;
    }

    .stats-overview {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 2rem;
      margin-bottom: 4rem;
    }
    .stat-box {
      padding: 2rem;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 20px;
      box-shadow: 0 10px 30px -10px rgba(0,0,0,0.3);
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      position: relative;
      overflow: hidden;
    }
    .stat-box::after {
      content: '';
      position: absolute;
      top: 0; right: 0; width: 150px; height: 150px;
      background: var(--accent);
      filter: blur(100px);
      opacity: 0.1;
      pointer-events: none;
    }
    .stat-info { display: flex; flex-direction: column; gap: 0.25rem; }
    .stat-label { font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); }
    .stat-value { font-size: 2.5rem; font-weight: 800; color: var(--text-primary); font-family: 'JetBrains Mono', monospace; }
    
    .stat-visual { display: flex; flex-direction: column; gap: 0.75rem; }
    .stat-bar { height: 12px; background: var(--bg-progress); border-radius: 99px; overflow: hidden; }
    .stat-fill { height: 100%; background: linear-gradient(to right, var(--accent), var(--purple)); border-radius: 99px; transition: width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); }
    .stat-percentage { font-size: 0.9rem; font-weight: 600; color: var(--accent); align-self: flex-end; }

    .breakdown-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }
    .mini-stat {
      padding: 1.25rem;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      transition: transform 0.2s;
    }
    .mini-stat:hover { transform: translateY(-2px); }
    .ms-label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); }
    .ms-value { font-size: 1.5rem; font-weight: 800; font-family: 'JetBrains Mono', monospace; }
    .mini-stat.done .ms-value { color: var(--green); }
    .mini-stat.inprog .ms-value { color: var(--yellow); }
    .mini-stat.revisit .ms-value { color: var(--purple); }
    .mini-stat.pending .ms-value { color: var(--text-muted); }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 2rem;
    }
    .category-card {
      position: relative;
      padding: 2rem;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 24px;
      cursor: pointer;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .category-card:hover {
      border-color: var(--accent);
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 20px 40px -15px rgba(0,0,0,0.4);
    }
    .card-bg-icon {
      position: absolute;
      top: -10px; right: -10px;
      font-size: 8rem;
      opacity: 0.03;
      transform: rotate(15deg);
      pointer-events: none;
      transition: all 0.3s;
    }
    .category-card:hover .card-bg-icon { opacity: 0.08; transform: rotate(0deg) scale(1.1); }
    
    .card-content { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 1.5rem; }
    .card-header { display: flex; flex-direction: column; gap: 0.25rem; }
    .category-name { font-size: 1.4rem; font-weight: 800; color: var(--text-primary); letter-spacing: -0.02em; }
    .category-count { font-size: 0.8rem; color: var(--text-muted); font-weight: 500; }

    .category-progress { display: flex; flex-direction: column; gap: 0.75rem; }
    .progress-info { display: flex; justify-content: space-between; align-items: flex-end; }
    .progress-pct { font-size: 1.8rem; font-weight: 800; color: var(--accent); font-family: 'JetBrains Mono', monospace; line-height: 1; }
    .progress-count { font-size: 0.8rem; color: var(--text-secondary); font-family: 'JetBrains Mono', monospace; }
    .progress-bar { height: 8px; background: var(--bg-progress); border-radius: 99px; overflow: hidden; }
    .progress-fill { height: 100%; background: var(--accent); border-radius: 99px; transition: width 0.8s ease-out; }

    .status-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .tag {
      padding: 0.25rem 0.6rem;
      border-radius: 6px;
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .tag.done { background: var(--green-subtle); color: var(--green); }
    .tag.inprog { background: var(--yellow-subtle); color: var(--yellow); }
    .tag.revisit { background: var(--purple-subtle); color: var(--purple); }

    .card-footer {
      margin-top: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--accent);
      font-weight: 700;
      font-size: 0.9rem;
      opacity: 0;
      transform: translateX(-10px);
      transition: all 0.3s;
    }
    .category-card:hover .card-footer { opacity: 1; transform: translateX(0); }

    .category-card.completed { border-color: var(--green); }
    .category-card.completed .progress-pct { color: var(--green); }
    .category-card.completed .progress-fill { background: var(--green); }

    .dashboard-footer {
      margin-top: 5rem;
      padding-top: 2rem;
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: center;
    }
    .reset-btn {
      padding: 0.75rem 1.5rem;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text-muted);
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .reset-btn:hover { background: var(--red-subtle); color: var(--red); border-color: var(--red); }

    @media (max-width: 900px) {
      .stats-overview { grid-template-columns: 1fr; }
      .category-dashboard { padding: 2rem 1rem; }
      .dashboard-title { font-size: 2rem; }
    }
  `]
})
export class CategoryDashboardComponent {
  private tracker = inject(TrackerService);

  categorySelected = output<Category>();

  overallStats = this.tracker.overallStats;
  categoryStats = computed(() => this.tracker.getAllCategoryStats());

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'DSA': return '▦';
      case 'System Design': return '☁';
      case 'DBMS & SQL': return '🗄';
      case 'JavaScript & TypeScript': return 'JS';
      case 'Angular': return 'A';
      case 'Python': return 'Py';
      default: return '◈';
    }
  }

  onReset(event: Event) {
    event.stopPropagation();
    if (confirm('Reset all progress? This cannot be undone.')) {
      this.tracker.resetAll();
    }
  }
}
