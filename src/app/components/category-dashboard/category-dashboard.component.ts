import { Component, inject, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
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

      <div class="dashboard-layout">
        <div class="main-content">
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

          <div class="section-divider">
            <h2 class="section-title">Knowledge Domains</h2>
            <div class="title-line"></div>
          </div>

          <div class="categories-grid">
            @for (category of categoryStats(); track category.category) {
              <div class="category-card" [class.completed]="category.percentage === 100" (click)="exploreCategory(category.category)">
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
        </div>

        <aside class="dashboard-sidebar">
          <div class="sidebar-header">
            <h2 class="sidebar-title">Activity Log</h2>
          </div>
          
          <!-- Activity Contribution Calendar -->
          <div class="activity-calendar">
            <div class="calendar-grid">
              @for (day of calendarDays(); track day.dateStr) {
                <div class="cal-day" [class]="'level-' + day.level" [title]="day.count + ' solved on ' + day.dateStr"></div>
              }
            </div>
            <div class="calendar-legend">
              <span class="legend-text">Less</span>
              <div class="cal-day level-0"></div>
              <div class="cal-day level-1"></div>
              <div class="cal-day level-2"></div>
              <div class="cal-day level-3"></div>
              <div class="cal-day level-4"></div>
              <span class="legend-text">More</span>
            </div>
          </div>

          <div class="activity-timeline">
            @if (activityLog().length === 0) {
              <div class="empty-activity">No completed problems yet. Start solving to build your streak!</div>
            }
            @for (day of activityLog(); track day.date) {
              <div class="activity-day">
                <div class="activity-date">
                  <span class="day-full">{{ day.date | date:'MMM d, y' }}</span>
                  <span class="day-count">{{ day.count }} solved</span>
                </div>
                <div class="activity-items">
                  @for (item of day.items; track item.title) {
                    <div class="activity-item">
                      <span class="item-icon">✓</span>
                      <div class="item-details">
                        <span class="item-title" [title]="item.title">{{ item.title }}</span>
                        <span class="item-cat">{{ item.category }}</span>
                      </div>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </aside>
      </div>
    </div>
  `,
  styles: [`
    .category-dashboard {
      padding: 3rem 2rem;
      max-width: 1600px;
      margin: 0 auto;
      min-height: 100vh;
      background-image: radial-gradient(circle at top right, var(--accent-subtle), transparent 500px),
                        radial-gradient(circle at bottom left, var(--green-subtle), transparent 500px);
      background-color: var(--bg-app);
      background-attachment: fixed;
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

    .dashboard-layout {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 3rem;
      align-items: start;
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

    .section-divider {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }
    .section-title { font-size: 1.2rem; font-weight: 800; color: var(--text-primary); white-space: nowrap; margin: 0; }
    .title-line { height: 1px; flex: 1; background: linear-gradient(to right, var(--border), transparent); }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .category-card {
      position: relative;
      padding: 1.75rem;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 20px;
      cursor: pointer;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .category-card:hover {
      border-color: var(--accent);
      transform: translateY(-4px);
      box-shadow: 0 15px 30px -10px rgba(0,0,0,0.3);
    }
    .card-bg-icon {
      position: absolute;
      top: -10px; right: -10px;
      font-size: 6rem;
      opacity: 0.03;
      transform: rotate(15deg);
      pointer-events: none;
      transition: all 0.3s;
    }
    .category-card:hover .card-bg-icon { opacity: 0.08; transform: rotate(0deg) scale(1.1); }
    
    .card-content { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 1.25rem; }
    .card-header { display: flex; flex-direction: column; gap: 0.25rem; }
    .category-name { font-size: 1.2rem; font-weight: 800; color: var(--text-primary); letter-spacing: -0.02em; line-height: 1.2; }
    .category-count { font-size: 0.75rem; color: var(--text-muted); font-weight: 500; }

    .category-progress { display: flex; flex-direction: column; gap: 0.5rem; }
    .progress-info { display: flex; justify-content: space-between; align-items: flex-end; }
    .progress-pct { font-size: 1.5rem; font-weight: 800; color: var(--accent); font-family: 'JetBrains Mono', monospace; line-height: 1; }
    .progress-count { font-size: 0.75rem; color: var(--text-secondary); font-family: 'JetBrains Mono', monospace; }
    .progress-bar { height: 6px; background: var(--bg-progress); border-radius: 99px; overflow: hidden; }
    .progress-fill { height: 100%; background: var(--accent); border-radius: 99px; transition: width 0.8s ease-out; }

    .status-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .tag {
      padding: 0.2rem 0.5rem;
      border-radius: 6px;
      font-size: 0.6rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .tag.done { background: var(--green-subtle); color: var(--green); }
    .tag.inprog { background: var(--yellow-subtle); color: var(--yellow); }
    .tag.revisit { background: var(--purple-subtle); color: var(--purple); }

    .card-footer {
      margin-top: 0.25rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--accent);
      font-weight: 700;
      font-size: 0.85rem;
      opacity: 0;
      transform: translateX(-10px);
      transition: all 0.3s;
    }
    .category-card:hover .card-footer { opacity: 1; transform: translateX(0); }

    .category-card.completed { border-color: var(--green); }
    .category-card.completed .progress-pct { color: var(--green); }
    .category-card.completed .progress-fill { background: var(--green); }

    /* SIDEBAR ACTIVITY LOG */
    .dashboard-sidebar {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 1.5rem;
      position: sticky;
      top: 100px;
      max-height: calc(100vh - 120px);
      overflow-y: auto;
    }
    .dashboard-sidebar::-webkit-scrollbar { width: 4px; }
    .dashboard-sidebar::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
    
    .sidebar-header { margin-bottom: 1.5rem; border-bottom: 1px solid var(--border); padding-bottom: 1rem; }
    .sidebar-title { font-size: 1.1rem; font-weight: 800; color: var(--text-primary); margin: 0; }
    
    .activity-calendar {
      margin-bottom: 1.5rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }
    .calendar-grid {
      display: grid;
      grid-template-rows: repeat(7, 1fr);
      grid-auto-flow: column;
      gap: 3px;
    }
    .cal-day {
      width: 12px;
      height: 12px;
      border-radius: 2px;
      background: var(--bg-progress);
    }
    .cal-day.level-1 { background: rgba(16, 185, 129, 0.3); }
    .cal-day.level-2 { background: rgba(16, 185, 129, 0.55); }
    .cal-day.level-3 { background: rgba(16, 185, 129, 0.8); }
    .cal-day.level-4 { background: var(--green); }
    
    .calendar-legend {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 0.65rem;
      color: var(--text-muted);
      margin-top: 0.5rem;
      align-self: flex-end;
    }
    .legend-text { margin: 0 4px; }

    .activity-timeline {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .empty-activity {
      text-align: center;
      padding: 2rem 1rem;
      color: var(--text-muted);
      font-size: 0.85rem;
      font-style: italic;
    }
    .activity-day {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .activity-date {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .day-full { font-weight: 700; color: var(--text-primary); font-size: 0.9rem; }
    .day-count { font-size: 0.65rem; font-weight: 700; color: var(--green); background: var(--green-subtle); padding: 0.15rem 0.5rem; border-radius: 99px; }
    .activity-items {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      border-left: 2px solid var(--border);
      margin-left: 0.5rem;
      padding-left: 1rem;
    }
    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      position: relative;
    }
    .item-icon { 
      color: var(--green); 
      font-size: 0.7rem; 
      margin-top: 0.1rem;
      position: absolute;
      left: -1.45rem;
      background: var(--bg-card);
      padding: 0.2rem 0;
    }
    .item-details { display: flex; flex-direction: column; gap: 0.25rem; min-width: 0; }
    .item-title { color: var(--text-primary); font-size: 0.8rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px; }
    .item-cat { font-size: 0.6rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; align-self: flex-start; }

    @media (max-width: 1200px) {
      .dashboard-layout { grid-template-columns: 1fr; }
      .dashboard-sidebar { position: static; max-height: none; }
      .stats-overview { grid-template-columns: 1fr; }
    }
    @media (max-width: 768px) {
      .category-dashboard { padding: 2rem 1rem; }
      .dashboard-title { font-size: 2rem; }
    }
  `]
})
export class CategoryDashboardComponent {
  private tracker = inject(TrackerService);
  private router = inject(Router);

  categorySelected = output<Category>();

  overallStats = this.tracker.overallStats;
  categoryStats = computed(() => this.tracker.getAllCategoryStats());
  activityLog = this.tracker.activityLog;

  activityMap = computed(() => {
    const map = new Map<string, number>();
    this.activityLog().forEach(log => {
      const d = new Date(log.date.getTime() - (log.date.getTimezoneOffset() * 60000));
      map.set(d.toISOString().split('T')[0], log.count);
    });
    return map;
  });

  calendarDays = computed(() => {
    const days = [];
    const today = new Date();
    // Generate the last 84 days (12 weeks)
    for (let i = 83; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const localD = new Date(d.getTime() - (d.getTimezoneOffset() * 60000));
      const dateStr = localD.toISOString().split('T')[0];
      
      const count = this.activityMap().get(dateStr) || 0;
      let level = 0;
      if (count > 0 && count <= 2) level = 1;
      else if (count > 2 && count <= 4) level = 2;
      else if (count > 4 && count <= 6) level = 3;
      else if (count > 6) level = 4;
      
      days.push({ dateStr, count, level });
    }
    return days;
  });

  exploreCategory(category: Category) {
    this.router.navigate(['/category', category]);
  }

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'DSA': return '▦';
      case 'System Design': return '☁';
      case 'AI Engineering': return '🤖';
      case 'DevOps & CI/CD': return '🚀';
      case 'DBMS/SQL': return '🗄';
      case 'JavaScript/TypeScript': return 'JS';
      case 'Angular': return 'A';
      case 'Python': return 'Py';
      default: return '◈';
    }
  }
}