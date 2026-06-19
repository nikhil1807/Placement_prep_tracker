import { Component, signal, computed, effect, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

type TimerMode = 'focus' | 'short' | 'long';

@Component({
  selector: 'app-pomodoro',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="timer-page-wrapper">
      <div class="pomodoro-card" [class]="mode()">
        <div class="timer-modes">
          <button (click)="setMode('focus')" [class.active]="mode() === 'focus'">Focus</button>
          <button (click)="setMode('short')" [class.active]="mode() === 'short'">Short Break</button>
          <button (click)="setMode('long')" [class.active]="mode() === 'long'">Long Break</button>
        </div>

        <div class="timer-display">
          <svg viewBox="0 0 100 100" class="progress-ring">
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--bg-progress)" stroke-width="4"/>
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--accent)" stroke-width="4"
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
      min-height: calc(100vh - 64px); /* Account for header if present, otherwise just centers */
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-app);
      padding: 2rem;
    }
    .pomodoro-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
      box-shadow: 0 10px 30px -10px rgba(0,0,0,0.3);
      position: relative;
      overflow: hidden;
      height: 100%;
    }
    .pomodoro-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at top right, var(--accent-subtle), transparent 150px);
      opacity: 0.5;
    }

    .timer-modes {
      display: flex;
      gap: 0.5rem;
      background: var(--bg-app);
      padding: 0.3rem;
      border-radius: 12px;
      position: relative;
      z-index: 1;
    }
    .timer-modes button {
      padding: 0.5rem 1rem;
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
      border-radius: 8px;
      transition: all 0.2s;
    }
    .timer-modes button.active {
      background: var(--bg-card);
      color: var(--accent);
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    }

    .timer-display {
      position: relative;
      width: 180px;
      height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .progress-ring {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .time-text {
      display: flex;
      align-items: baseline;
      font-family: 'JetBrains Mono', monospace;
      font-size: 3rem;
      font-weight: 800;
      color: var(--text-primary);
      z-index: 1;
    }
    .separator { opacity: 0.5; font-size: 2.5rem; margin: 0 2px; }

    .timer-controls {
      display: flex;
      align-items: center;
      gap: 1rem;
      z-index: 1;
    }
    .control-btn.main {
      padding: 0.75rem 2.5rem;
      border-radius: 12px;
      border: none;
      background: var(--accent);
      color: white;
      font-weight: 800;
      letter-spacing: 0.1em;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 10px 20px -5px var(--accent-subtle);
    }
    .control-btn.main:hover {
      transform: translateY(-2px);
      filter: brightness(1.1);
    }
    .control-btn.reset {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--bg-app);
      color: var(--text-muted);
      font-size: 1.2rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .control-btn.reset:hover {
      background: var(--bg-hover);
      color: var(--text-primary);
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
      letter-spacing: 0.1em;
    }
    .mode-desc {
      font-size: 0.85rem;
      color: var(--text-secondary);
      margin-top: 0.25rem;
      font-weight: 500;
    }

    /* Mode Colors */
    .pomodoro-card.short { --accent: var(--green); --accent-subtle: var(--green-subtle); }
    .pomodoro-card.long { --accent: var(--purple); --accent-subtle: var(--purple-subtle); }
  `]
})
export class PomodoroTimerComponent implements OnDestroy {
  mode = signal<TimerMode>('focus');
  isRunning = signal(false);
  timeLeft = signal(25 * 60);
  sessions = signal(1);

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
