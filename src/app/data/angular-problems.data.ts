import { Topic } from '../models/dsa.models';

export const ANGULAR_DATA: Topic[] = [
  // --- LEARNING TRACK ---
  {
    id: 'ang-learn-core',
    name: 'Modern Core & Architecture',
    icon: '🏗️',
    category: 'Angular',
    subType: 'learning',
    description: 'Standalone components, new control flow, and architectural shifts in modern Angular.',
    order: 1,
    problems: [
      { id: 'angc-1', title: 'Standalone Components vs NgModules', difficulty: 'Easy', leetcodeUrl: 'https://angular.dev/guide/components', status: 'todo' },
      { id: 'angc-2', title: 'New Control Flow (@if, @for, @switch)', difficulty: 'Easy', leetcodeUrl: 'https://angular.dev/guide/templates/control-flow', status: 'todo' },
      { id: 'angc-3', title: 'Component Lifecycle Hooks', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/components/lifecycle', status: 'todo' },
      { id: 'angc-4', title: 'Content Projection (ng-content)', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/components/content-projection', status: 'todo' },
      { id: 'angc-5', title: 'Attribute vs Structural Directives', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/directives', status: 'todo' },
    ]
  },
  {
    id: 'ang-learn-signals',
    name: 'Signals & Reactivity',
    icon: '⚡',
    category: 'Angular',
    subType: 'learning',
    description: 'Fine-grained reactivity with Angular Signals (v16+).',
    order: 2,
    problems: [
      { id: 'angs-1', title: 'Signals Basics: signal(), computed(), effect()', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/signals', status: 'todo' },
      { id: 'angs-2', title: 'Signal Inputs, Outputs, and Model', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/signals/inputs', status: 'todo' },
      { id: 'angs-3', title: 'RxJS Interop (toSignal, toObservable)', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/signals/rxjs-interop', status: 'todo' },
      { id: 'angs-4', title: 'Untracked Signals & Effect Cleanup', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/signals#untracked-reads', status: 'todo' },
    ]
  },
  {
    id: 'ang-learn-rxjs',
    name: 'RxJS & Async Programming',
    icon: '🌊',
    category: 'Angular',
    subType: 'learning',
    description: 'Mastering streams, operators, and memory leak prevention.',
    order: 3,
    problems: [
      { id: 'angr-1', title: 'Subjects: BehaviorSubject vs ReplaySubject', difficulty: 'Medium', leetcodeUrl: 'https://rxjs.dev/guide/subject', status: 'todo' },
      { id: 'angr-2', title: 'Higher-Order Mapping (switchMap vs mergeMap vs concatMap)', difficulty: 'Hard', leetcodeUrl: 'https://rxjs.dev/guide/operators', status: 'todo' },
      { id: 'angr-3', title: 'Combining Streams (combineLatest, forkJoin)', difficulty: 'Medium', leetcodeUrl: 'https://rxjs.dev/api/index/function/combineLatest', status: 'todo' },
      { id: 'angr-4', title: 'Preventing Memory Leaks (takeUntilDestroyed)', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed', status: 'todo' },
      { id: 'angr-5', title: 'Cold vs Hot Observables', difficulty: 'Hard', leetcodeUrl: 'https://rxjs.dev/guide/observable', status: 'todo' },
    ]
  },
  {
    id: 'ang-learn-di',
    name: 'Dependency Injection & Routing',
    icon: '💉',
    category: 'Angular',
    subType: 'learning',
    description: 'Hierarchical DI, Tokens, and modern routing features.',
    order: 4,
    problems: [
      { id: 'angdi-1', title: 'Hierarchical DI & Resolution Modifiers (@Optional, @Self)', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/di/hierarchical-di', status: 'todo' },
      { id: 'angdi-2', title: 'InjectionTokens & Provider Types (useFactory, useValue)', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/di/dependency-injection-providers', status: 'todo' },
      { id: 'angdi-3', title: 'The inject() function vs Constructor DI', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/di', status: 'todo' },
      { id: 'angdi-4', title: 'Functional Router Guards & Resolvers', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/routing/router-tutorial', status: 'todo' },
      { id: 'angdi-5', title: 'Lazy Loading & Preloading Strategies', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/routing/lazy-loading', status: 'todo' },
    ]
  },
  {
    id: 'ang-learn-perf',
    name: 'Performance & SSR',
    icon: '🚀',
    category: 'Angular',
    subType: 'learning',
    description: 'Change detection, deferrable views, and Server-Side Rendering.',
    order: 5,
    problems: [
      { id: 'angp-1', title: 'Change Detection Strategy: Default vs OnPush', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/components/change-detection', status: 'todo' },
      { id: 'angp-2', title: 'Deferrable Views (@defer) & Viewport Triggers', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/defer', status: 'todo' },
      { id: 'angp-3', title: 'Hydration & Server-Side Rendering (SSR)', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/ssr', status: 'todo' },
      { id: 'angp-4', title: 'Zone.js vs Zoneless Angular', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/experimental/zoneless', status: 'todo' },
    ]
  },

  // --- PRACTICE TRACK ---
  {
    id: 'ang-prac-patterns',
    name: 'Implementation Patterns',
    icon: '🛠️',
    category: 'Angular',
    subType: 'practice',
    description: 'Common interview coding scenarios and component design.',
    order: 6,
    problems: [
      { id: 'angpr-1', title: 'Build a Typeahead / Autocomplete with RxJS', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/forms/reactive-forms', status: 'todo' },
      { id: 'angpr-2', title: 'Implement an HttpInterceptor for JWT Refresh', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/http/interceptors', status: 'todo' },
      { id: 'angpr-3', title: 'Write a Custom Structural Directive (*ngIf Custom)', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/directives/structural-directives', status: 'todo' },
      { id: 'angpr-4', title: 'Create a reusable ControlValueAccessor Form Component', difficulty: 'Hard', leetcodeUrl: 'https://angular.dev/guide/forms/custom-form-controls', status: 'todo' },
      { id: 'angpr-5', title: 'DOM Manipulation: ViewChild, ElementRef & Renderer2', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/components/dom-apis', status: 'todo' },
    ]
  },
  {
    id: 'ang-prac-state',
    name: 'State Management',
    icon: '📦',
    category: 'Angular',
    subType: 'practice',
    description: 'Managing complex application state.',
    order: 7,
    problems: [
      { id: 'angst-1', title: 'Service with a Subject Pattern', difficulty: 'Medium', leetcodeUrl: 'https://angular.dev/guide/signals', status: 'todo' },
      { id: 'angst-2', title: 'NgRx Global Store Architecture', difficulty: 'Hard', leetcodeUrl: 'https://ngrx.io/guide/store', status: 'todo' },
      { id: 'angst-3', title: 'NgRx SignalStore Implementation', difficulty: 'Medium', leetcodeUrl: 'https://ngrx.io/guide/signals', status: 'todo' },
    ]
  }
];
