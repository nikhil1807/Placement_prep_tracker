import { Component, signal, computed, effect, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

type TimerMode = 'focus' | 'short' | 'long';

@Component({
  selector: 'app-pomodoro',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="timer-page-wrapper">
      <div class="pomodoro-card tech-card" [class]="mode()" [class.running]="isRunning()">
        <div class="timer-modes">
          <button (click)="setMode('focus')" [class.active]="mode() === 'focus'">Focus</button>
          <button (click)="setMode('short')" [class.active]="mode() === 'short'">Short Break</button>
          <button (click)="setMode('long')" [class.active]="mode() === 'long'">Long Break</button>
        </div>

        <div class="timer-display">
          <svg viewBox="0 0 100 100" class="progress-ring">
            <defs>
              <linearGradient id="ring-grad-focus" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--accent)" />
                <stop offset="100%" stop-color="var(--pink)" />
              </linearGradient>
              <linearGradient id="ring-grad-short" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--green)" />
                <stop offset="100%" stop-color="var(--accent)" />
              </linearGradient>
              <linearGradient id="ring-grad-long" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--purple)" />
                <stop offset="100%" stop-color="var(--pink)" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--bg-progress)" stroke-width="4"/>
            <circle cx="50" cy="50" r="45" fill="none" [attr.stroke]="ringGradient()" stroke-width="4"
              [attr.stroke-dasharray]="circumference"
              [attr.stroke-dashoffset]="dashOffset()"
              stroke-linecap="round"
              transform="rotate(-90 50 50)"/>
          </svg>
          <div class="time-text">
            <span class="minutes">{{ displayMinutes() }}</span>
            <span class="separator">:</span>
            <span class="seconds">{{ displaySeconds() }}</span>
          </div>
        </div>

        <div class="timer-controls">
          <button class="control-btn main" (click)="toggle()">
            {{ isRunning() ? 'PAUSE' : 'START' }}
          </button>
          <button class="control-btn reset" (click)="reset()">
            ↺
          </button>
        </div>

        <div class="timer-footer">
          <span class="session-count">Session #{{ sessions() }}</span>
          <p class="mode-desc">{{ modeLabel() }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .timer-page-wrapper {
      min-height: calc(100vh - 64px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }
    .pomodoro-card {
      padding: 3.5rem 2.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2.2rem;
      height: 100%;
      min-width: 340px;
      position: relative;
      overflow: hidden;
    }
    .pomodoro-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at top right, var(--accent-subtle), transparent 200px);
      opacity: 0.4;
      pointer-events: none;
    }

    .timer-modes {
      display: flex;
      gap: 0.35rem;
      background: rgba(0, 0, 0, 0.15);
      padding: 0.3rem;
      border-radius: 12px;
      position: relative;
      z-index: 1;
      border: 1px solid var(--border);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    .timer-modes button {
      padding: 0.5rem 1.1rem;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-secondary);
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      border-radius: 8px;
      font-family: inherit;
      transition: all 0.2s ease;
    }
    .timer-modes button:hover {
      color: var(--text-primary);
      background: rgba(255, 255, 255, 0.04);
    }
    .timer-modes button.active {
      background: var(--accent);
      color: #ffffff;
      box-shadow: 0 4px 12px var(--accent-subtle);
    }

    .timer-display {
      position: relative;
      width: 190px;
      height: 190px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .progress-ring {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      filter: drop-shadow(0 4px 12px var(--accent-subtle));
      transition: filter 0.3s ease;
    }

    .time-text {
      display: flex;
      align-items: baseline;
      font-family: 'JetBrains Mono', monospace;
      font-size: 3.4rem;
      font-weight: 700;
      color: var(--text-primary);
      z-index: 1;
      letter-spacing: -0.02em;
    }
    .separator { opacity: 0.35; font-size: 2.8rem; margin: 0 2px; }

    .timer-controls {
      display: flex;
      align-items: center;
      gap: 1rem;
      z-index: 1;
    }
    .control-btn.main {
      padding: 0.75rem 2.75rem;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: var(--accent);
      color: #ffffff;
      font-family: inherit;
      font-weight: 600;
      letter-spacing: 0.08em;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1);
      box-shadow: 0 4px 15px var(--accent-subtle);
    }
    .control-btn.main:hover {
      transform: translateY(-2px);
      background: var(--pink);
      box-shadow: 0 8px 20px rgba(167, 139, 250, 0.2);
    }
    .control-btn.reset {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--text-secondary);
      font-size: 1.2rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }
    .control-btn.reset:hover {
      background: var(--bg-hover);
      color: var(--text-primary);
      border-color: var(--accent);
      transform: translateY(-2px);
    }

    .timer-footer {
      text-align: center;
      z-index: 1;
    }
    .session-count {
      font-size: 0.7rem;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    .mode-desc {
      font-size: 0.85rem;
      color: var(--text-secondary);
      margin-top: 0.25rem;
      font-weight: 500;
    }

    /* Mode Colors override variables mapping to standard palette */
    .pomodoro-card.focus {
      --accent: #6366f1;
      --accent-subtle: rgba(99, 102, 241, 0.1);
      --pink: #a78bfa;
    }
    .pomodoro-card.short {
      --accent: var(--green);
      --accent-subtle: var(--green-subtle);
      --pink: #6366f1;
    }
    .pomodoro-card.long {
      --accent: var(--purple);
      --accent-subtle: var(--purple-subtle);
      --pink: #a78bfa;
    }
  `]
})
export class PomodoroTimerComponent implements OnDestroy {
  mode = signal<TimerMode>('focus');
  isRunning = signal(false);
  timeLeft = signal(25 * 60);
  sessions = signal(1);

  ringGradient = computed(() => {
    switch (this.mode()) {
      case 'focus': return 'url(#ring-grad-focus)';
      case 'short': return 'url(#ring-grad-short)';
      case 'long': return 'url(#ring-grad-long)';
    }
  });

  constructor() {
    effect(() => {
      const state = {
        mode: this.mode(),
        isRunning: this.isRunning(),
        timeLeft: this.timeLeft(),
        lastUpdated: Date.now()
      };
      localStorage.setItem('dsa-tracker-pomodoro', JSON.stringify(state));
    });
  }

  private intervalId?: any;
  circumference = 2 * Math.PI * 45;

  displayMinutes = computed(() => Math.floor(this.timeLeft() / 60).toString().padStart(2, '0'));
  displaySeconds = computed(() => (this.timeLeft() % 60).toString().padStart(2, '0'));
  
  modeLabel = computed(() => {
    switch (this.mode()) {
      case 'focus': return 'Time to focus!';
      case 'short': return 'Take a quick break';
      case 'long': return 'Rest and recharge';
    }
  });

  dashOffset = computed(() => {
    const total = this.getTotalSeconds();
    return this.circumference * (1 - this.timeLeft() / total);
  });

  toggle() {
    if (this.isRunning()) {
      this.pause();
    } else {
      this.start();
    }
  }

  start() {
    this.isRunning.set(true);
    this.intervalId = setInterval(() => {
      this.timeLeft.update(t => {
        if (t <= 0) {
          this.onTimerComplete();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  pause() {
    this.isRunning.set(false);
    if (this.intervalId) clearInterval(this.intervalId);
  }

  reset() {
    this.pause();
    this.timeLeft.set(this.getTotalSeconds());
  }

  setMode(mode: TimerMode) {
    this.mode.set(mode);
    this.reset();
  }

  private onTimerComplete() {
    this.pause();
    if (this.mode() === 'focus') {
      this.sessions.update(s => s + 1);
    }
    // Simple audio alert or notification could go here
    alert('Timer complete!');
  }

  private getTotalSeconds(): number {
    switch (this.mode()) {
      case 'focus': return 25 * 60;
      case 'short': return 5 * 60;
      case 'long': return 15 * 60;
    }
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
    try {
      const raw = localStorage.getItem('dsa-tracker-pomodoro');
      if (raw) {
        const state = JSON.parse(raw);
        state.isRunning = false;
        localStorage.setItem('dsa-tracker-pomodoro', JSON.stringify(state));
      }
    } catch { /* ignore */ }
  }
}
