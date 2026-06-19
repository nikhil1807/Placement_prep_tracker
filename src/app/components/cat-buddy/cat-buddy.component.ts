import { Component, inject, signal, OnInit, OnDestroy, HostListener, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrackerService } from '../../services/tracker.service';

type CatState = 'idle' | 'study' | 'sleep' | 'celebrate';

@Component({
  selector: 'app-cat-buddy',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="cat-container" 
      [class.assistant-open]="isAssistantVisible()" 
      [class.walking]="isWalking()"
      [class]="state()"
      [style.left.px]="posX()"
      [style.transition]="transitionStyle()"
      (click)="onClick()"
      title="Click me for motivation! 🐈">
      
      <!-- Speech Bubble -->
      @if (bubbleText()) {
        <div class="speech-bubble">
          {{ bubbleText() }}
          <div class="bubble-arrow"></div>
        </div>
      }
      
      <!-- Cat SVG (Flipped dynamically based on walking direction) -->
      <svg 
        id="cat-buddy-element" 
        viewBox="0 0 100 100" 
        class="cat-svg" 
        [class.clicked]="isClicked()"
        [style.transform]="facingLeft() ? 'scaleX(-1)' : 'scaleX(1)'">
        
        @if (isWalking()) {
          <!-- Side walking view (quadruped walking pose with legs) -->
          <g class="cat-walk-group">
            <!-- Back Left Leg (drawn behind body) -->
            <line class="leg bl" x1="36" y1="56" x2="36" y2="76" stroke="var(--cat-color)" stroke-width="4.5" stroke-linecap="round" />
            <!-- Front Right Leg (drawn behind body) -->
            <line class="leg fr" x1="66" y1="56" x2="66" y2="76" stroke="var(--cat-color)" stroke-width="4.5" stroke-linecap="round" />
            
            <!-- Tail -->
            <path class="cat-tail-side" d="M30 50 C15 45, 10 32, 15 22" fill="none" stroke="var(--cat-color)" stroke-width="5" stroke-linecap="round" />
            
            <!-- Torso (Chest, back, neck, head) -->
            <!-- Torso Base -->
            <ellipse cx="50" cy="50" rx="20" ry="12" fill="var(--cat-color)" />
            
            <!-- Neck -->
            <path d="M 58 42 L 70 34 L 68 46 Z" fill="var(--cat-color)" />

            <!-- Head -->
            <circle cx="70" cy="36" r="9" fill="var(--cat-color)" />
            
            <!-- Ears -->
            <polygon points="68 28, 72 17, 75 28" fill="var(--cat-color)" />
            <polygon points="63 30, 65 19, 68 30" fill="var(--cat-color)" />
            
            <!-- Eye (side view has 1 eye visible) -->
            <circle cx="73" cy="34" r="1.5" fill="var(--cat-detail-color)" />
            
            <!-- Nose -->
            <circle cx="79" cy="36" r="1" fill="#fda4af" />
            
            <!-- Whiskers -->
            <line x1="77" y1="38" x2="84" y2="40" stroke="var(--cat-detail-color)" stroke-width="0.8" />
            <line x1="77" y1="39" x2="83" y2="43" stroke="var(--cat-detail-color)" stroke-width="0.8" />
            
            <!-- Front Left Leg (drawn in front of body) -->
            <line class="leg fl" x1="62" y1="56" x2="62" y2="76" stroke="var(--cat-color)" stroke-width="4.5" stroke-linecap="round" />
            <!-- Back Right Leg (drawn in front of body) -->
            <line class="leg br" x1="41" y1="56" x2="41" y2="76" stroke="var(--cat-color)" stroke-width="4.5" stroke-linecap="round" />
          </g>
        } @else {
          <!-- Sitting view (looks at mouse if not sleeping) -->
          <!-- Tail -->
          <path class="cat-tail" d="M70 80 Q85 80 80 50 Q75 40 70 45" fill="none" stroke="var(--cat-color)" stroke-width="6" stroke-linecap="round" />
          
          <!-- Body -->
          <path class="cat-body" d="M35 85 C35 55, 65 55, 65 85 Z" fill="var(--cat-color)" />
          
          <!-- Head & Face Group -->
          <g [class.cat-head-group]="state() !== 'sleep'">
            <!-- Ears -->
            <polygon class="cat-ear" points="34 37, 30 20, 46 32" fill="var(--cat-color)" />
            <polygon class="cat-ear" points="66 37, 70 20, 54 32" fill="var(--cat-color)" />
            
            <!-- Head Base -->
            <ellipse class="cat-head" cx="50" cy="45" rx="18" ry="15" fill="var(--cat-color)" />
            
            @if (state() === 'sleep') {
              <!-- Sleeping Eyes -->
              <path class="cat-sleep-eye left" d="M40 45 Q44 47 46 45" fill="none" stroke="var(--cat-detail-color)" stroke-width="1.8" stroke-linecap="round" />
              <path class="cat-sleep-eye right" d="M54 45 Q56 47 60 45" fill="none" stroke="var(--cat-detail-color)" stroke-width="1.8" stroke-linecap="round" />
            } @else {
              <!-- Open Eyes -->
              <circle class="cat-eye-bg left" cx="43" cy="44" r="3.5" fill="#ffffff" />
              <circle class="cat-pupil left" cx="43" cy="44" r="1.8" fill="var(--cat-eye-color)" />
              
              <circle class="cat-eye-bg right" cx="57" cy="44" r="3.5" fill="#ffffff" />
              <circle class="cat-pupil right" cx="57" cy="44" r="1.8" fill="var(--cat-eye-color)" />
            }
            
            <!-- Nose -->
            <polygon class="cat-nose" points="49.2 48, 50.8 48, 50 49.2" fill="#fda4af" />
            
            <!-- Mouth -->
            <path class="cat-mouth" d="M48 51 Q50 52.5 50 51 Q50 52.5 52 51" fill="none" stroke="var(--cat-detail-color)" stroke-width="1.2" stroke-linecap="round" />
            
            @if (state() === 'study') {
              <!-- Smart Glasses -->
              <circle class="glasses-frame left" cx="43" cy="44" r="5.2" fill="none" stroke="#f59e0b" stroke-width="1.5" />
              <circle class="glasses-frame right" cx="57" cy="44" r="5.2" fill="none" stroke="#f59e0b" stroke-width="1.5" />
              <path class="glasses-bridge" d="M48.2 44 L51.8 44" stroke="#f59e0b" stroke-width="1.5" />
            }
          </g>
          
          @if (state() === 'study') {
            <!-- Mini Book in front of cat -->
            <g class="mini-book-group">
              <path class="study-book" d="M 36 82 Q 50 78 64 82 L 62 90 Q 50 86 38 90 Z" fill="var(--accent)" stroke="#ffffff" stroke-width="0.8" />
              <path class="study-book-pages" d="M 50 80 L 50 88" stroke="#ffffff" stroke-width="0.8" />
            </g>
          }
        }
      </svg>
      
      @if (state() === 'sleep') {
        <!-- Floating Zzz's -->
        <div class="zzz-container">
          <span class="zzz z1">z</span>
          <span class="zzz z2">z</span>
          <span class="zzz z3">z</span>
        </div>
      }

      @if (state() === 'celebrate') {
        <!-- Sparkles -->
        <div class="sparkles-container">
          <span class="sparkle sp1">✨</span>
          <span class="sparkle sp2">⭐️</span>
          <span class="sparkle sp3">✨</span>
          <span class="sparkle sp4">🎉</span>
        </div>
      }
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .cat-container {
      position: fixed;
      bottom: 2rem;
      width: 75px;
      height: 75px;
      z-index: 1002;
      cursor: pointer;
      user-select: none;
    }
    
    .cat-container:hover {
      transform: scale(1.06);
    }
    
    .cat-svg {
      width: 100%;
      height: 100%;
      overflow: visible;
      filter: drop-shadow(0 10px 15px rgba(0,0,0,0.3));
      transition: transform 0.3s ease-in-out;
      transform-origin: center;
    }
    
    /* Design Colors */
    #cat-buddy-element {
      --cat-color: var(--accent);
      --cat-detail-color: var(--bg-app);
      --cat-eye-color: var(--bg-app);
      --glasses-color: #f59e0b;
      --book-bg: var(--accent);
      --book-border: #ffffff;
      
      --mouse-x: 0;
      --mouse-y: 0;
    }
    
    /* Normal Breathing Animations for Sitting view */
    .cat-body, .cat-head, .cat-ear {
      transform-origin: 50px 85px;
      animation: breathe 3s infinite ease-in-out;
    }
    
    @keyframes breathe {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.03, 1.01) translateY(-0.5px); }
    }
    
    .cat-tail {
      transform-origin: 70px 80px;
      animation: wag 4s infinite ease-in-out;
    }
    
    @keyframes wag {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(-12deg) skewX(-2deg); }
    }
    
    .cat-eye-bg, .cat-pupil {
      transform-origin: 43px 44px;
      animation: blink 6s infinite ease-in-out;
    }
    .cat-eye-bg.right, .cat-pupil.right {
      transform-origin: 57px 44px;
    }
    
    @keyframes blink {
      0%, 96%, 100% { transform: scaleY(1); }
      98% { transform: scaleY(0.1); }
    }
    
    /* Head group look-at transition */
    .cat-head-group {
      transform: translate(calc(var(--mouse-x, 0) * 3.5px), calc(var(--mouse-y, 0) * 2.5px));
      transition: transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1);
    }
    
    .cat-pupil {
      transform: translate(calc(var(--mouse-x, 0) * 2px), calc(var(--mouse-y, 0) * 1.5px));
      transition: transform 0.2s cubic-bezier(0.25, 0.8, 0.25, 1);
    }
    
    /* Leg swinging animations for side profile */
    .leg.fl { transform-origin: 62px 56px; animation: swing-1 0.6s infinite ease-in-out; }
    .leg.br { transform-origin: 41px 56px; animation: swing-1 0.6s infinite ease-in-out; }
    
    .leg.fr { transform-origin: 66px 56px; animation: swing-2 0.6s infinite ease-in-out; }
    .leg.bl { transform-origin: 36px 56px; animation: swing-2 0.6s infinite ease-in-out; }
    
    @keyframes swing-1 {
      0%, 100% { transform: rotate(-22deg); }
      50% { transform: rotate(22deg); }
    }
    
    @keyframes swing-2 {
      0%, 100% { transform: rotate(22deg); }
      50% { transform: rotate(-22deg); }
    }
    
    /* Torso/head bobbing for walking group */
    .cat-container.walking .cat-walk-group {
      animation: walk-bob 0.3s infinite ease-in-out;
    }
    
    @keyframes walk-bob {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    }
    
    /* Tail swing in side-profile walking */
    .cat-tail-side {
      transform-origin: 30px 50px;
      animation: tail-swing-side 1.2s infinite ease-in-out;
    }
    
    @keyframes tail-swing-side {
      0%, 100% { transform: rotate(-10deg); }
      50% { transform: rotate(10deg); }
    }
    
    /* Squash & Stretch on click */
    .cat-svg.clicked {
      animation: squash 0.3s ease-out;
    }
    
    @keyframes squash {
      0% { transform: scale(1); }
      30% { transform: scale(1.15, 0.85); }
      60% { transform: scale(0.9, 1.1); }
      100% { transform: scale(1); }
    }
    
    /* Speech Bubble */
    .speech-bubble {
      position: absolute;
      bottom: 85px;
      right: 50%;
      transform: translateX(50%);
      background: var(--bg-card);
      border: 1px solid var(--accent);
      border-radius: 12px;
      padding: 0.5rem 0.75rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-primary);
      box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);
      white-space: nowrap;
      pointer-events: none;
      animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      z-index: 10;
    }
    
    .bubble-arrow {
      position: absolute;
      bottom: -6px;
      left: 50%;
      transform: translateX(-50%) rotate(45deg);
      width: 10px;
      height: 10px;
      background: var(--bg-card);
      border-right: 1px solid var(--accent);
      border-bottom: 1px solid var(--accent);
    }
    
    @keyframes popIn {
      0% { opacity: 0; transform: translateX(50%) translateY(10px) scale(0.8); }
      100% { opacity: 1; transform: translateX(50%) translateY(0) scale(1); }
    }
    
    /* Zzz Sleep Animation */
    .zzz-container {
      position: absolute;
      top: -10px;
      left: 15px;
      pointer-events: none;
    }
    
    .zzz {
      position: absolute;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      color: var(--accent);
      opacity: 0;
    }
    
    .z1 { animation: zzz-anim 3s infinite 0s; font-size: 0.8rem; }
    .z2 { animation: zzz-anim 3s infinite 1s; font-size: 1rem; }
    .z3 { animation: zzz-anim 3s infinite 2s; font-size: 1.2rem; }
    
    @keyframes zzz-anim {
      0% { opacity: 0; transform: translate(0, 0) scale(0.6); }
      20% { opacity: 0.8; }
      100% { opacity: 0; transform: translate(-15px, -30px) scale(1.1); }
    }
    
    /* Sparkles Celebration Animation */
    .sparkles-container {
      position: absolute;
      inset: -10px;
      pointer-events: none;
    }
    
    .sparkle {
      position: absolute;
      font-size: 1rem;
      opacity: 0;
    }
    
    .sp1 { top: 0; left: 10px; animation: sparkle-anim 1.5s infinite 0s; }
    .sp2 { top: -10px; right: 10px; animation: sparkle-anim 1.8s infinite 0.2s; }
    .sp3 { bottom: 10px; left: -5px; animation: sparkle-anim 1.4s infinite 0.4s; }
    .sp4 { bottom: 20px; right: -5px; animation: sparkle-anim 1.6s infinite 0.1s; }
    
    @keyframes sparkle-anim {
      0% { opacity: 0; transform: scale(0.5) translateY(0); }
      50% { opacity: 1; transform: scale(1.2) translateY(-15px); }
      100% { opacity: 0; transform: scale(0.8) translateY(-30px); }
    }
    
    /* Micro book styles */
    .mini-book-group {
      transform-origin: 50px 85px;
      animation: book-breathe 3s infinite ease-in-out;
    }
    @keyframes book-breathe {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-0.8px); }
    }
  `]
})
export class CatBuddyComponent implements OnInit, OnDestroy {
  private tracker = inject(TrackerService);

  state = signal<CatState>('idle');
  bubbleText = signal<string | null>(null);
  isAssistantVisible = signal(false);
  isClicked = signal(false);

  // Position and movement signals
  posX = signal<number>(0);
  facingLeft = signal<boolean>(false);
  isWalking = signal<boolean>(false);
  walkDuration = signal<number>(0);

  transitionStyle = computed(() => 
    this.isWalking() ? `left ${this.walkDuration()}s cubic-bezier(0.4, 0, 0.2, 1)` : 'none'
  );

  private bubbleTimeout?: any;
  private visibilityInterval?: any;
  private wanderInterval?: any;
  private walkTimeout?: any;
  private solvedSubscription?: any;
  private mouseActiveTimeout?: any;
  private glanceTimeout?: any;

  isMouseActive = false;

  quotes = [
    "Ready to optimize some time complexity? 🐈",
    "Did you check the edge cases? 🐾",
    "Time to write some clean code! 💻",
    "You are doing amazing, senior dev! ✨",
    "Need a focus block? Start the Pomodoro! ⏱️",
    "Remember to stretch and hydrate! 💧",
    "A meow-gificent solution awaits! 🐈‍⬛",
    "Errors are just proof that you're trying!",
    "Let's catch some bugs today! 🪲"
  ];

  ngOnInit() {
    // Start at bottom right corner initially
    const initialX = window.innerWidth - 120;
    this.posX.set(initialX);

    this.checkTimerState();
    this.subscribeToSolvedEvents();
    
    // Check assistant visibility and timer state periodically
    this.visibilityInterval = setInterval(() => {
      this.checkAssistantVisibility();
      this.checkTimerState();
    }, 500);

    // Wander around periodically (every 12 seconds)
    this.wanderInterval = setInterval(() => {
      this.wander();
    }, 12000);

    // Initial greeting after 1.5 seconds
    setTimeout(() => {
      this.showBubble("Hello! Let's solve some problems! 🐾");
    }, 1500);
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.isMouseActive = true;
    if (this.mouseActiveTimeout) clearTimeout(this.mouseActiveTimeout);
    this.mouseActiveTimeout = setTimeout(() => {
      this.isMouseActive = false;
    }, 3000);

    if (this.state() === 'sleep' || this.isWalking()) return;

    const catEl = document.getElementById('cat-buddy-element');
    if (!catEl) return;
    
    const rect = catEl.getBoundingClientRect();
    const catCenterX = rect.left + rect.width / 2;
    const catCenterY = rect.top + rect.height / 2;
    
    const dx = event.clientX - catCenterX;
    const dy = event.clientY - catCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > 0) {
      const factor = Math.min(distance, 250) / 250;
      // Invert mouse target on X if the SVG is scaled by -1 to keep look-at correct
      const dxAdjusted = this.facingLeft() ? -dx : dx;
      const mx = (dxAdjusted / distance) * factor;
      const my = (dy / distance) * factor;
      
      catEl.style.setProperty('--mouse-x', mx.toString());
      catEl.style.setProperty('--mouse-y', my.toString());
    }
  }

  @HostListener('window:storage', ['$event'])
  onStorageChange(event: StorageEvent) {
    if (event.key === 'dsa-tracker-pomodoro') {
      this.checkTimerState();
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    // Keep cat inside the resized window bounds
    const maxAllowedX = window.innerWidth - 100 - (this.isAssistantVisible() ? 280 : 0);
    if (this.posX() > maxAllowedX) {
      this.posX.set(Math.max(20, maxAllowedX));
    }
  }

  checkAssistantVisibility() {
    const el = document.querySelector('.assistant-popup.visible');
    const isOpen = !!el;
    const wasOpen = this.isAssistantVisible();
    this.isAssistantVisible.set(isOpen);

    // If it just opened and we are currently positioned under it, move left immediately
    if (isOpen && !wasOpen) {
      const maxAllowedX = window.innerWidth - 380; // Stay to the left of the 320px popup
      if (this.posX() > maxAllowedX) {
        if (this.walkTimeout) clearTimeout(this.walkTimeout);
        const distance = this.posX() - maxAllowedX;
        const duration = Math.max(0.5, distance / 130); // Slide quickly

        this.facingLeft.set(true);
        this.walkDuration.set(duration);
        this.isWalking.set(true);
        this.posX.set(maxAllowedX);

        this.walkTimeout = setTimeout(() => {
          this.isWalking.set(false);
        }, duration * 1000);
      }
    }
  }

  checkTimerState() {
    // If currently celebrating, don't interrupt it
    if (this.state() === 'celebrate') return;

    try {
      const raw = localStorage.getItem('dsa-tracker-pomodoro');
      if (raw) {
        const state = JSON.parse(raw);
        // Ensure state is relatively recent (within 30 seconds) to avoid stale data
        const isRecent = Date.now() - state.lastUpdated < 30000;
        if (state.isRunning && isRecent) {
          const nextState: CatState = state.mode === 'focus' ? 'study' : 'sleep';
          if (this.state() !== nextState) {
            this.state.set(nextState);
            this.showBubble(nextState === 'study' ? "Study time! Round glasses on! 👓" : "Time for a nap... Zzz 💤");
          }
          return;
        }
      }
    } catch { /* ignore */ }

    // Fall back to idle if no running timer is found
    if (this.state() !== 'idle' && this.state() !== 'celebrate') {
      this.state.set('idle');
      this.showBubble("Timer stopped! Time for play. 🎾");
    }
  }

  wander() {
    // Only walk when idle, and not already walking
    if (this.state() !== 'idle' || this.isWalking()) return;

    // 30% chance to just stay still and glance around
    if (Math.random() < 0.3) {
      this.randomGlance();
      return;
    }

    const padding = 30;
    const catWidth = 80;
    const minX = padding;
    
    // Calculate right bound based on screen size and Study Assistant visibility
    let maxX = window.innerWidth - catWidth - padding;
    if (this.isAssistantVisible()) {
      maxX = window.innerWidth - 380;
    }

    if (maxX <= minX) return;

    // Select random X position
    const targetX = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
    const distance = Math.abs(targetX - this.posX());

    if (distance < 30) return; // Skip walking if distance is too short

    const speed = 70; // pixels per second
    const duration = distance / speed;

    this.facingLeft.set(targetX < this.posX());
    this.walkDuration.set(duration);
    this.isWalking.set(true);
    this.posX.set(targetX);

    if (this.walkTimeout) clearTimeout(this.walkTimeout);
    this.walkTimeout = setTimeout(() => {
      this.isWalking.set(false);
    }, duration * 1000);
  }

  randomGlance() {
    if (this.state() !== 'idle' || this.isWalking() || this.isMouseActive) return;

    const glances = [
      { x: -0.6, y: 0 },
      { x: 0.6, y: 0 },
      { x: 0, y: -0.4 }
    ];

    const glance = glances[Math.floor(Math.random() * glances.length)];
    // Adjust x direction depending on cat's orientation
    const adjustedX = this.facingLeft() ? -glance.x : glance.x;

    const catEl = document.getElementById('cat-buddy-element');
    if (catEl) {
      catEl.style.setProperty('--mouse-x', adjustedX.toString());
      catEl.style.setProperty('--mouse-y', glance.y.toString());

      if (this.glanceTimeout) clearTimeout(this.glanceTimeout);
      this.glanceTimeout = setTimeout(() => {
        if (!this.isMouseActive && catEl) {
          catEl.style.setProperty('--mouse-x', '0');
          catEl.style.setProperty('--mouse-y', '0');
        }
      }, 1500);
    }
  }

  subscribeToSolvedEvents() {
    this.solvedSubscription = this.tracker.problemSolved$.subscribe(() => {
      this.triggerCelebration();
    });
  }

  triggerCelebration() {
    this.state.set('celebrate');
    this.showBubble("MEOW! Solved it! Amazing job! 🎉", 4000);
    
    setTimeout(() => {
      this.state.set('idle');
      this.checkTimerState();
    }, 4000);
  }

  showBubble(text: string, durationMs: number = 3500) {
    if (this.bubbleTimeout) clearTimeout(this.bubbleTimeout);
    this.bubbleText.set(text);
    this.bubbleTimeout = setTimeout(() => {
      this.bubbleText.set(null);
    }, durationMs);
  }

  onClick() {
    if (this.state() === 'celebrate') return;
    
    if (this.state() === 'sleep') {
      this.showBubble("Zzz... (Prrr...) 💤");
      return;
    }
    
    // Cycle quotes
    const randomIndex = Math.floor(Math.random() * this.quotes.length);
    this.showBubble(this.quotes[randomIndex]);
    
    // Squash & Stretch animation trigger
    this.isClicked.set(true);
    setTimeout(() => {
      this.isClicked.set(false);
    }, 300);
  }

  ngOnDestroy() {
    if (this.visibilityInterval) clearInterval(this.visibilityInterval);
    if (this.wanderInterval) clearInterval(this.wanderInterval);
    if (this.solvedSubscription) this.solvedSubscription.unsubscribe();
    if (this.bubbleTimeout) clearTimeout(this.bubbleTimeout);
    if (this.mouseActiveTimeout) clearTimeout(this.mouseActiveTimeout);
    if (this.glanceTimeout) clearTimeout(this.glanceTimeout);
    if (this.walkTimeout) clearTimeout(this.walkTimeout);
  }
}
