import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TrackerService } from '../../services/tracker.service';

@Component({
  selector: 'app-study-assistant',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="assistant-popup" [class.visible]="isVisible()">
      @if (recommendation()) {
        <button class="close-btn" (click)="dismiss()" title="Dismiss">×</button>
        <div class="assistant-header">
          <span class="assistant-icon">🤖</span>
          <span class="assistant-title">Study Assistant</span>
        </div>
        
        <p class="assistant-reason">{{ recommendation()!.reason }}</p>
        
        <div class="recommendation-card">
          <div class="rc-header">
            <span class="rc-category">{{ recommendation()!.category }}</span>
            <span class="rc-diff" [class]="recommendation()!.problem.difficulty.toLowerCase()">
              {{ recommendation()!.problem.difficulty }}
            </span>
          </div>
          <h4 class="rc-topic">{{ recommendation()!.topic.name }}</h4>
          <p class="rc-problem">{{ recommendation()!.problem.title }}</p>
        </div>

        <button class="go-btn" (click)="goToRecommendation()">
          Let's Go →
        </button>
      }
    </div>
  `,
  styles: [`
    .assistant-popup {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      width: 320px;
      background: var(--bg-card);
      border: 1px solid var(--accent);
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5), 0 0 20px rgba(129, 140, 248, 0.15);
      z-index: 1000;
      transform: translateY(150%) scale(0.9);
      opacity: 0;
      transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
      pointer-events: none;
    }
    .assistant-popup.visible {
      transform: translateY(0) scale(1);
      opacity: 1;
      pointer-events: auto;
    }

    .close-btn {
      position: absolute;
      top: 0.75rem;
      right: 1rem;
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 1.5rem;
      cursor: pointer;
      line-height: 1;
      transition: color 0.2s;
    }
    .close-btn:hover { color: var(--text-primary); }

    .assistant-header { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem; }
    .assistant-icon { font-size: 1.2rem; }
    .assistant-title { font-size: 0.9rem; font-weight: 800; color: var(--text-primary); letter-spacing: 0.05em; text-transform: uppercase; }

    .assistant-reason {
      font-size: 0.85rem;
      color: var(--text-secondary);
      margin: 0 0 1rem;
      font-style: italic;
    }

    .recommendation-card {
      background: var(--bg-app);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem;
      margin-bottom: 1rem;
    }
    .rc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .rc-category { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--accent); }
    .rc-diff { font-size: 0.65rem; padding: 0.15rem 0.4rem; border-radius: 4px; font-weight: 600; }
    .rc-diff.easy { background: var(--green-subtle); color: var(--green); }
    .rc-diff.medium { background: var(--yellow-subtle); color: var(--yellow); }
    .rc-diff.hard { background: var(--red-subtle); color: var(--red); }
    
    .rc-topic { font-size: 0.8rem; color: var(--text-muted); margin: 0 0 0.25rem; }
    .rc-problem { font-size: 1rem; font-weight: 700; color: var(--text-primary); margin: 0; line-height: 1.3; }

    .go-btn {
      width: 100%;
      padding: 0.75rem;
      border: none;
      border-radius: 8px;
      background: var(--accent);
      color: white;
      font-weight: 700;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    .go-btn:hover { filter: brightness(1.1); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(129, 140, 248, 0.3); }

    @media (max-width: 600px) {
      .assistant-popup {
        bottom: 1rem; right: 1rem; left: 1rem; width: auto;
      }
    }
  `]
})
export class StudyAssistantComponent implements OnInit {
  private tracker = inject(TrackerService);
  private router = inject(Router);

  isVisible = signal(false);
  recommendation = signal<ReturnType<TrackerService['getRecommendation']>>(null);

  ngOnInit() {
    // Delay the popup to make it feel like a gentle reminder after the app loads
    setTimeout(() => {
      this.checkRecommendation();
    }, 2500);
  }

  checkRecommendation() {
    const rec = this.tracker.getRecommendation();
    if (rec) {
      this.recommendation.set(rec);
      this.isVisible.set(true);
    }
  }

  goToRecommendation() {
    const rec = this.recommendation();
    if (!rec) return;

    this.isVisible.set(false);
    this.router.navigate(['/category', rec.category, 'topic', rec.topic.id]);
  }

  dismiss() {
    this.isVisible.set(false);
  }
}
