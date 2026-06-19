import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { StudyAssistantComponent } from './components/study-assistant/study-assistant.component';
import { CatBuddyComponent } from './components/cat-buddy/cat-buddy.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    StudyAssistantComponent,
    CatBuddyComponent
  ],
  template: `
    <app-header (goHome)="goHome()" />
    <main class="main-content">
      <router-outlet />
    </main>
    <app-study-assistant></app-study-assistant>
    <app-cat-buddy />
  `,
  styles: [`
    :host { display: block; }
    .main-content { min-height: calc(100vh - 64px); overflow-y: auto; }
  `]
})
export class AppComponent {
  private router = inject(Router);

  goHome() {
    this.router.navigate(['/']);
  }
}
