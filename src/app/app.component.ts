import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { ProblemListComponent } from './components/problem-list/problem-list.component';
import { StatsDashboardComponent } from './components/stats-dashboard/stats-dashboard.component';
import { CategoryDashboardComponent } from './components/category-dashboard/category-dashboard.component';
import { Category } from './models/dsa.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ProblemListComponent,
    StatsDashboardComponent,
    CategoryDashboardComponent,
  ],
  template: `
    <app-header (goHome)="goHome()" />
    <main class="main-content">
      @if (activeTopic()) {
        <app-problem-list
          [topicId]="activeTopic()!"
          (back)="backToCategory()" />
      } @else if (activeCategory()) {
        <app-stats-dashboard
          [category]="activeCategory()!"
          (topicClicked)="selectTopic($event)"
          (back)="goHome()" />
      } @else {
        <app-category-dashboard (categorySelected)="exploreCategory($event)" />
      }
    </main>
  `,
  styles: [`
    :host { display: block; }
    .main-content { min-height: calc(100vh - 64px); overflow-y: auto; }
  `]
})
export class AppComponent {
  activeCategory = signal<Category | null>(null);
  activeTopic = signal<string | null>(null);

  exploreCategory(category: Category) {
    this.activeCategory.set(category);
    this.activeTopic.set(null);
  }

  selectTopic(id: string) {
    this.activeTopic.set(id);
  }

  backToCategory() {
    this.activeTopic.set(null);
  }

  goHome() {
    this.activeCategory.set(null);
    this.activeTopic.set(null);
  }
}
