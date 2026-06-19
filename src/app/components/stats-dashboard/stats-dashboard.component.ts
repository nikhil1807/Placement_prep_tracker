import { Component, inject, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TrackerService } from '../../services/tracker.service';
import { Category } from '../../models/dsa.models';

@Component({
  selector: 'app-stats-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard">
      <button class="back-btn" (click)="goBack()">← All Categories</button>

      <div class="dash-hero tech-card">
        <h2 class="dash-title">{{ category() }} Progress</h2>
        <p class="dash-sub">{{ categoryTopics().length }} topics · Track every problem in this category</p>
        <div class="overall-ring-row">
          <div class="ring-container">
            <svg viewBox="0 0 120 120" class="ring-svg">
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--bg-progress)" stroke-width="10"/>
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--accent)" stroke-width="10"
                [attr.stroke-dasharray]="circumference"
                [attr.stroke-dashoffset]="dashOffset()"
                stroke-linecap="round"
                transform="rotate(-90 60 60)"/>
            </svg>
            <div class="ring-center">
              <span class="ring-val">{{ pct() | number:'1.0-0' }}%</span>
              <span class="ring-lbl">complete</span>
            </div>
          </div>
          <div class="overall-counts">
            <div class="count-row"><span class="count-dot done"></span><span class="count-label">Solved</span><span class="count-val">{{ stats().done }}</span></div>
            <div class="count-row"><span class="count-dot inprog"></span><span class="count-label">In Progress</span><span class="count-val">{{ stats().inProgress }}</span></div>
            <div class="count-row"><span class="count-dot revisit"></span><span class="count-label">Revisit</span><span class="count-val">{{ stats().revisit }}</span></div>
            <div class="count-row"><span class="count-dot todo"></span><span class="count-label">Remaining</span><span class="count-val">{{ stats().total - stats().done - stats().inProgress - stats().revisit }}</span></div>
            <div class="count-divider"></div>
            <div class="count-row total"><span class="count-label">Total Problems</span><span class="count-val">{{ stats().total }}</span></div>
          </div>
        </div>
      </div>

      <div class="diff-section">
        <h3 class="section-title">By Difficulty</h3>
        <div class="diff-cards">
          <div class="diff-card easy tech-card">
            <div class="diff-card-top">
              <span class="diff-card-label">Easy</span>
              <span class="diff-card-val">{{ stats().easyDone }}/{{ stats().easy }}</span>
            </div>
            <div class="diff-bar"><div class="diff-bar-fill" [style.width.%]="easyPct()"></div></div>
          </div>
          <div class="diff-card medium tech-card">
            <div class="diff-card-top">
              <span class="diff-card-label">Medium</span>
              <span class="diff-card-val">{{ stats().mediumDone }}/{{ stats().medium }}</span>
            </div>
            <div class="diff-bar"><div class="diff-bar-fill" [style.width.%]="medPct()"></div></div>
          </div>
          <div class="diff-card hard tech-card">
            <div class="diff-card-top">
              <span class="diff-card-label">Hard</span>
              <span class="diff-card-val">{{ stats().hardDone }}/{{ stats().hard }}</span>
            </div>
            <div class="diff-bar"><div class="diff-bar-fill" [style.width.%]="hardPct()"></div></div>
          </div>
        </div>
      </div>

      <div class="topics-section">
        @if (isDualTrack()) {
          <div class="track-container">
            <div class="track-column">
              <h3 class="section-title learning-title">📖 Learning Path</h3>
              <div class="topic-grid">
                @for (topic of learningTopics(); track topic.id) {
                  <ng-container [ngTemplateOutlet]="topicCard" [ngTemplateOutletContext]="{ topic: topic }"></ng-container>
                }
              </div>
            </div>
            <div class="track-column">
              <h3 class="section-title practice-title">🛠️ Practice Path</h3>
              <div class="topic-grid">
                @for (topic of practiceTopics(); track topic.id) {
                  <ng-container [ngTemplateOutlet]="topicCard" [ngTemplateOutletContext]="{ topic: topic }"></ng-container>
                }
              </div>
            </div>
          </div>
        } @else {
          <h3 class="section-title">{{ category() }} Topics</h3>
          <div class="topic-grid">
            @for (topic of categoryTopics(); track topic.id) {
              <ng-container [ngTemplateOutlet]="topicCard" [ngTemplateOutletContext]="{ topic: topic }"></ng-container>
            }
          </div>
        }
      </div>
    </div>

    <ng-template #topicCard let-topic="topic">
      <button class="topic-card tech-card" (click)="exploreTopic(topic.id)">
        <div class="tc-top">
          <span class="tc-icon">{{ topic.icon }}</span>
          <span class="tc-pct" [class.complete]="getStats(topic.id).done === getStats(topic.id).total && getStats(topic.id).total > 0">{{ getStats(topic.id).total > 0 ? (getStats(topic.id).done / getStats(topic.id).total * 100 | number:'1.0-0') : 0 }}%</span>
        </div>
        <p class="tc-name">{{ topic.name }}</p>
        <div class="tc-bar">
          <div class="tc-fill" [style.width.%]="getStats(topic.id).total > 0 ? (getStats(topic.id).done / getStats(topic.id).total * 100) : 0"></div>
        </div>
        <p class="tc-count">{{ getStats(topic.id).done }}/{{ getStats(topic.id).total }}</p>
      </button>
    </ng-template>
  `,
  styles: [`
    .dashboard { padding: 2rem; max-width: 1400px; margin: 0 auto; }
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
    .dash-hero {
      margin-bottom: 2.5rem;
      padding: 1.5rem;
      position: relative;
    }
    .dash-title { font-size: 1.8rem; font-weight: 700; color: var(--text-primary); margin: 0 0 0.25rem; letter-spacing: -0.02em; }
    .dash-sub { color: var(--text-muted); margin: 0 0 1.5rem; font-size: 0.9rem; }
    .overall-ring-row { display: flex; align-items: center; gap: 2rem; }
    .ring-container { position: relative; width: 120px; height: 120px; flex-shrink: 0; }
    .ring-svg { 
      width: 120px; 
      height: 120px; 
      filter: drop-shadow(0 4px 10px rgba(99, 102, 241, 0.15));
    }
    .ring-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .ring-val { font-size: 1.4rem; font-weight: 800; color: var(--text-primary); font-family: 'JetBrains Mono', monospace; line-height: 1; }
    .ring-lbl { font-size: 0.6rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; }
    .overall-counts { display: flex; flex-direction: column; gap: 0.4rem; }
    .count-row { display: flex; align-items: center; gap: 0.6rem; }
    .count-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .count-dot.done { background: var(--green); }
    .count-dot.inprog { background: var(--yellow); }
    .count-dot.revisit { background: var(--purple); }
    .count-dot.todo { background: var(--text-muted); }
    .count-label { font-size: 0.8rem; color: var(--text-secondary); flex: 1; }
    .count-val { font-size: 0.85rem; font-weight: 700; font-family: 'JetBrains Mono', monospace; color: var(--text-primary); }
    .count-divider { height: 1px; background: var(--border); margin: 0.2rem 0; }
    .count-row.total .count-label { font-weight: 600; color: var(--text-primary); }
 
    .section-title { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); margin: 0 0 1rem; }
    .learning-title { color: var(--accent); }
    .practice-title { color: var(--green); }
    
    .track-container { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    .track-column { display: flex; flex-direction: column; }
 
    .diff-section { margin-bottom: 2.5rem; }
    .diff-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .diff-card { 
      padding: 1rem 1.25rem; 
      transition: all 0.25s ease;
    }
    .diff-card:hover {
      transform: translateY(-2px);
    }
    .diff-card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
    .diff-card-label { font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
    .diff-card-val { font-size: 1rem; font-weight: 800; font-family: 'JetBrains Mono', monospace; }
    .diff-bar { height: 6px; background: var(--bg-progress); border-radius: 99px; overflow: hidden; }
    .diff-bar-fill { height: 100%; border-radius: 99px; transition: width 0.4s ease; }
    .diff-card.easy .diff-card-label { color: var(--green); }
    .diff-card.easy .diff-card-val { color: var(--green); }
    .diff-card.medium .diff-card-label { color: var(--yellow); }
    .diff-card.medium .diff-card-val { color: var(--yellow); }
    .diff-card.hard .diff-card-label { color: var(--red); }
    .diff-card.hard .diff-card-val { color: var(--red); }
 
    .topics-section { margin-bottom: 2rem; }
    .topic-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0.75rem; }
    .topic-card {
      padding: 1rem;
      cursor: pointer;
      text-align: left;
      transition: all 0.25s ease;
    }
    .topic-card:hover { 
      border-color: var(--accent) !important; 
      background: var(--bg-hover) !important; 
    }
    .tc-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .tc-icon { font-size: 1.3rem; }
    .tc-pct { font-size: 0.7rem; font-weight: 700; color: var(--text-muted); font-family: 'JetBrains Mono', monospace; }
    .tc-pct.complete { color: var(--green); }
    .tc-name { font-size: 0.78rem; font-weight: 700; color: var(--text-primary); margin: 0 0 0.5rem; line-height: 1.3; }
    .tc-bar { height: 4px; background: var(--bg-progress); border-radius: 99px; overflow: hidden; margin-bottom: 0.35rem; }
    .tc-fill { height: 100%; background: var(--accent); border-radius: 99px; transition: width 0.4s ease; }
    .tc-count { font-size: 0.65rem; color: var(--text-muted); margin: 0; font-family: 'JetBrains Mono', monospace; }
 
    @media (max-width: 900px) {
      .track-container { grid-template-columns: 1fr; }
      .dashboard { padding: 1.5rem; }
      .diff-cards { grid-template-columns: 1fr; }
      .overall-ring-row { flex-direction: column; align-items: flex-start; }
    }
  `]
})
export class StatsDashboardComponent {
  private tracker = inject(TrackerService);
  private router = inject(Router);

  category = input.required<Category>();
  topicClicked = output<string>();
  back = output<void>();

  categoryTopics = computed(() => this.tracker.getTopicsByCategory(this.category()));
  stats = computed(() => this.tracker.getCategoryDetailStats(this.category()));
  
  isDualTrack = computed(() => this.category() === 'System Design' || this.category() === 'AI Engineering' || this.category() === 'Angular' || this.category() === 'DevOps & CI/CD');
  learningTopics = computed(() => this.categoryTopics().filter(t => t.subType === 'learning'));
  practiceTopics = computed(() => this.categoryTopics().filter(t => t.subType === 'practice'));

  circumference = 2 * Math.PI * 52;

  pct = () => { const s = this.stats(); return s.total > 0 ? (s.done / s.total) * 100 : 0; };
  dashOffset = () => this.circumference * (1 - this.pct() / 100);
  easyPct = () => { const s = this.stats(); return s.easy > 0 ? (s.easyDone / s.easy) * 100 : 0; };
  medPct = () => { const s = this.stats(); return s.medium > 0 ? (s.mediumDone / s.medium) * 100 : 0; };
  hardPct = () => { const s = this.stats(); return s.hard > 0 ? (s.hardDone / s.hard) * 100 : 0; };

  getStats(topicId: string) { return this.tracker.getTopicStats(topicId); }

  exploreTopic(topicId: string) {
    this.router.navigate(['/category', this.category(), 'topic', topicId]);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
