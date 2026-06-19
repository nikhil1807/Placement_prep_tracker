import { ApplicationConfig } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(),
    provideRouter([
      { 
        path: '', 
        loadComponent: () => import('./components/category-dashboard/category-dashboard.component').then(m => m.CategoryDashboardComponent) 
      },
      {
        path: 'timer',
        loadComponent: () => import('./components/pomodoro/pomodoro.component').then(m => m.PomodoroTimerComponent)
      },
      { 
        path: 'category/:category', 
        loadComponent: () => import('./components/stats-dashboard/stats-dashboard.component').then(m => m.StatsDashboardComponent) 
      },
      { 
        path: 'category/:category/topic/:topicId', 
        loadComponent: () => import('./components/problem-list/problem-list.component').then(m => m.ProblemListComponent) 
      },
      { path: '**', redirectTo: '' }
    ], withComponentInputBinding())
  ]
};
