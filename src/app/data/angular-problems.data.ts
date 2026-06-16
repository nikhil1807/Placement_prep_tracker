import { Topic } from '../models/dsa.models';

export const ANGULAR_DATA: Topic[] = [
  {
    id: 'angular-fundamentals',
    name: 'Fundamentals',
    icon: '▲',
    category: 'Angular',
    description: 'Core Angular concepts and architecture.',
    order: 1,
    problems: [
      { id: 'angf-1', title: 'Components & Templates', difficulty: 'Easy', leetcodeUrl: 'https://angular.io/guide/component-overview', status: 'todo' },
      { id: 'angf-2', title: 'Directives & Structural Directives', difficulty: 'Easy', leetcodeUrl: 'https://angular.io/guide/attribute-directives', status: 'todo' },
      { id: 'angf-3', title: 'Two-Way Data Binding', difficulty: 'Easy', leetcodeUrl: 'https://angular.io/guide/two-way-binding', status: 'todo' },
      { id: 'angf-4', title: 'Property & Event Binding', difficulty: 'Easy', leetcodeUrl: 'https://angular.io/guide/property-binding', status: 'todo' },
      { id: 'angf-5', title: 'Dependency Injection', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/dependency-injection', status: 'todo' },
      { id: 'angf-6', title: 'Services & Providers', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/creating-injectable-service', status: 'todo' },
    ]
  },
  {
    id: 'angular-rxjs-reactive',
    name: 'RxJS & Reactive Programming',
    icon: '⚡',
    category: 'Angular',
    description: 'Observables, Operators, and Reactive Forms.',
    order: 2,
    problems: [
      { id: 'angrx-1', title: 'Observables vs Promises', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/observables-in-angular', status: 'todo' },
      { id: 'angrx-2', title: 'Common RxJS Operators', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/rx-library', status: 'todo' },
      { id: 'angrx-3', title: 'Subject Types (Subject, BehaviorSubject)', difficulty: 'Medium', leetcodeUrl: 'https://rxjs.dev/guide/subject', status: 'todo' },
      { id: 'angrx-4', title: 'Hot vs Cold Observables', difficulty: 'Hard', leetcodeUrl: 'https://angular.io/guide/observables', status: 'todo' },
      { id: 'angrx-5', title: 'Unsubscribe Patterns & Memory Leaks', difficulty: 'Hard', leetcodeUrl: 'https://angular.io/guide/unsubscribing-observables', status: 'todo' },
      { id: 'angrx-6', title: 'Reactive Forms', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/reactive-forms', status: 'todo' },
    ]
  },
  {
    id: 'angular-routing-modules',
    name: 'Routing & Modules',
    icon: '🗺',
    category: 'Angular',
    description: 'Routing, lazy loading, and module organization.',
    order: 3,
    problems: [
      { id: 'angrm-1', title: 'Routing Configuration', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/router', status: 'todo' },
      { id: 'angrm-2', title: 'Route Guards (CanActivate, CanDeactivate)', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/router-tutorial-toh#prevent-unauthorized-access', status: 'todo' },
      { id: 'angrm-3', title: 'Lazy Loading Modules', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/lazy-loading-ngmodules', status: 'todo' },
      { id: 'angrm-4', title: 'Shared Modules Pattern', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/sharing-ngmodules', status: 'todo' },
      { id: 'angrm-5', title: 'Feature Modules', difficulty: 'Easy', leetcodeUrl: 'https://angular.io/guide/feature-modules', status: 'todo' },
      { id: 'angrm-6', title: 'Core Module Pattern', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/styleguide#core-feature-module', status: 'todo' },
    ]
  },
  {
    id: 'angular-performance',
    name: 'Performance & Advanced',
    icon: '🚀',
    category: 'Angular',
    description: 'Change Detection, AOT, OnPush Strategy, and optimization.',
    order: 4,
    problems: [
      { id: 'angp-1', title: 'Change Detection Strategy', difficulty: 'Hard', leetcodeUrl: 'https://angular.io/guide/change-detection', status: 'todo' },
      { id: 'angp-2', title: 'OnPush Change Detection', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/change-detection-skipping', status: 'todo' },
      { id: 'angp-3', title: 'Ahead of Time (AOT) Compilation', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/aot-compiler', status: 'todo' },
      { id: 'angp-4', title: 'Tree Shaking & Bundle Size', difficulty: 'Hard', leetcodeUrl: 'https://angular.io/guide/tree-shakeable-providers', status: 'todo' },
      { id: 'angp-5', title: 'Lifecycle Hooks', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/lifecycle-hooks', status: 'todo' },
      { id: 'angp-6', title: 'Standalone Components', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/standalone-components', status: 'todo' },
    ]
  },
  {
    id: 'angular-http-interceptors',
    name: 'HTTP & Interceptors',
    icon: '🌐',
    category: 'Angular',
    description: 'HTTP Requests, Interceptors, and Error Handling.',
    order: 5,
    problems: [
      { id: 'angh-1', title: 'HttpClient Usage', difficulty: 'Easy', leetcodeUrl: 'https://angular.io/guide/http', status: 'todo' },
      { id: 'angh-2', title: 'HTTP Interceptors', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/http-request-phase-handler', status: 'todo' },
      { id: 'angh-3', title: 'Error Handling with Observables', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/http-request-phase-handler', status: 'todo' },
      { id: 'angh-4', title: 'Request Cancellation & Timeout', difficulty: 'Medium', leetcodeUrl: 'https://angular.io/guide/http', status: 'todo' },
      { id: 'angh-5', title: 'Retry Logic', difficulty: 'Medium', leetcodeUrl: 'https://rxjs.dev/api/operators/retry', status: 'todo' },
    ]
  }
];
