import { Component, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrackerService } from '../../services/tracker.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="header-left">
        <button class="icon-btn" (click)="goHome.emit()" title="Home">🏠</button>
        <span class="logo-mark">{{ '{' }} {{ '}' }}</span>
        <div>
          <h1 class="header-title">Interview Prep</h1>
          <p class="header-sub">DSA • System Design • DBMS • Angular • JS/TS • Python</p>
        </div>
      </div>
      <div class="header-right">
        <div class="header-actions">
          <a href="/timer" target="_blank" class="timer-link" title="Open Focus Timer in new tab">
            <span class="timer-icon">⏱️</span>
            <span class="timer-text">Focus Timer</span>
          </a>
          <button
            class="icon-btn theme-btn"
            (click)="theme.toggle()"
            [attr.aria-label]="theme.isDark() ? 'Switch to light mode' : 'Switch to dark mode'"
            [title]="theme.isDark() ? 'Light mode' : 'Dark mode'">
            {{ theme.isDark() ? '☀️' : '🌙' }}
          </button>
        </div>
        <div class="header-stats">
          <div class="stat-pill easy">
            <span class="pill-label">Easy</span>
            <span class="pill-val">{{ stats().easyDone }}/{{ stats().easy }}</span>
          </div>
          <div class="stat-pill medium">
            <span class="pill-label">Medium</span>
            <span class="pill-val">{{ stats().mediumDone }}/{{ stats().medium }}</span>
          </div>
          <div class="stat-pill hard">
            <span class="pill-label">Hard</span>
            <span class="pill-val">{{ stats().hardDone }}/{{ stats().hard }}</span>
          </div>
          <div class="stat-pill total">
            <span class="pill-label">Total</span>
            <span class="pill-val">{{ stats().done }}/{{ stats().total }}</span>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: sticky;
      top: 0;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      height: 64px;
      background: var(--bg-header);
      border-bottom: 1px solid var(--border);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
    }
    .header-left { display: flex; align-items: center; gap: 1rem; }
    .header-right { display: flex; align-items: center; gap: 1.5rem; }
    .header-actions { display: flex; align-items: center; gap: 0.75rem; }
    .timer-link {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      text-decoration: none;
      padding: 0.45rem 0.85rem;
      border-radius: 99px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--text-primary);
      transition: all 0.2s ease;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .timer-link:hover {
      background: var(--bg-hover);
      border-color: var(--accent);
      transform: translateY(-1px);
    }
    .icon-btn {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 99px;
      padding: 0.5rem;
      cursor: pointer;
      font-size: 1.1rem;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      color: var(--text-primary);
    }
    .icon-btn:hover {
      background: var(--bg-hover);
      border-color: var(--accent);
      transform: translateY(-1px);
    }
    .logo-mark {
      font-size: 1.6rem;
      font-weight: 700;
      color: var(--accent);
      font-family: 'JetBrains Mono', monospace;
      line-height: 1;
    }
    .header-title {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
      letter-spacing: -0.02em;
    }
    .header-sub {
      font-size: 0.7rem;
      color: var(--text-muted);
      margin: 0;
      letter-spacing: 0.02em;
    }
    .header-stats { display: flex; gap: 0.5rem; align-items: center; }
    .stat-pill {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0.3rem 0.75rem;
      border-radius: 12px;
      min-width: 60px;
      border: 1px solid var(--border);
      background: var(--bg-card);
    }
    .pill-label { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); }
    .pill-val { font-size: 0.85rem; font-weight: 700; font-family: 'JetBrains Mono', monospace; }
    .easy .pill-val { color: var(--green); }
    .medium .pill-val { color: var(--yellow); }
    .hard .pill-val { color: var(--red); }
    .total .pill-val { color: var(--accent); }
  `]
})
export class HeaderComponent {
  private tracker = inject(TrackerService);
  theme = inject(ThemeService);
  stats = this.tracker.overallStats;
  goHome = output<void>();
}
