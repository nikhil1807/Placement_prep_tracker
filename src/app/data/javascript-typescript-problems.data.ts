import { Topic } from '../models/dsa.models';

export const JAVASCRIPT_TYPESCRIPT_DATA: Topic[] = [
  {
    id: 'js-fundamentals',
    name: 'JavaScript Fundamentals',
    icon: '📜',
    category: 'JavaScript/TypeScript',
    description: 'Core JavaScript concepts and features.',
    order: 1,
    problems: [
      { id: 'jsf-1', title: 'Closures & Scope', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures', status: 'todo' },
      { id: 'jsf-2', title: 'Hoisting & Temporal Dead Zone', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Hoisting', status: 'todo' },
      { id: 'jsf-3', title: 'Prototypal Inheritance', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain', status: 'todo' },
      { id: 'jsf-4', title: 'This Context & Binding', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this', status: 'todo' },
      { id: 'jsf-5', title: 'Event Loop & Microtasks', difficulty: 'Hard', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop', status: 'todo' },
      { id: 'jsf-6', title: 'Destructuring & Spread Operator', difficulty: 'Easy', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment', status: 'todo' },
    ]
  },
  {
    id: 'js-async',
    name: 'Asynchronous JavaScript',
    icon: '⏳',
    category: 'JavaScript/TypeScript',
    description: 'Promises, Async/Await, and Callbacks.',
    order: 2,
    problems: [
      { id: 'jsas-1', title: 'Callbacks & Callback Hell', difficulty: 'Easy', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous', status: 'todo' },
      { id: 'jsas-2', title: 'Promises & Promise Chaining', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise', status: 'todo' },
      { id: 'jsas-3', title: 'Async/Await', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises', status: 'todo' },
      { id: 'jsas-4', title: 'Promise.all vs Promise.allSettled', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all', status: 'todo' },
      { id: 'jsas-5', title: 'Error Handling in Async Code', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise', status: 'todo' },
    ]
  },
  {
    id: 'js-dom-events',
    name: 'DOM & Events',
    icon: '🖱',
    category: 'JavaScript/TypeScript',
    description: 'DOM manipulation, event handling, and delegation.',
    order: 3,
    problems: [
      { id: 'jsdom-1', title: 'DOM Traversal & Manipulation', difficulty: 'Easy', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model', status: 'todo' },
      { id: 'jsdom-2', title: 'Event Bubbling & Capturing', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events', status: 'todo' },
      { id: 'jsdom-3', title: 'Event Delegation', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events', status: 'todo' },
      { id: 'jsdom-4', title: 'Custom Events', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/Events/Creating_and_triggering_events', status: 'todo' },
      { id: 'jsdom-5', title: 'Virtual Scrolling & Performance', difficulty: 'Hard', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame', status: 'todo' },
    ]
  },
  {
    id: 'ts-types-generics',
    name: 'TypeScript Advanced',
    icon: '🔷',
    category: 'JavaScript/TypeScript',
    description: 'Types, Generics, Interfaces, and Advanced TypeScript.',
    order: 4,
    problems: [
      { id: 'tsa-1', title: 'Interfaces vs Types', difficulty: 'Easy', leetcodeUrl: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html', status: 'todo' },
      { id: 'tsa-2', title: 'Generics & Constraints', difficulty: 'Medium', leetcodeUrl: 'https://www.typescriptlang.org/docs/handbook/2/generics.html', status: 'todo' },
      { id: 'tsa-3', title: 'Union & Intersection Types', difficulty: 'Medium', leetcodeUrl: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html', status: 'todo' },
      { id: 'tsa-4', title: 'Utility Types', difficulty: 'Medium', leetcodeUrl: 'https://www.typescriptlang.org/docs/handbook/utility-types.html', status: 'todo' },
      { id: 'tsa-5', title: 'Decorators & Metadata', difficulty: 'Hard', leetcodeUrl: 'https://www.typescriptlang.org/docs/handbook/decorators.html', status: 'todo' },
      { id: 'tsa-6', title: 'Type Guards & Type Narrowing', difficulty: 'Medium', leetcodeUrl: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html', status: 'todo' },
    ]
  },
  {
    id: 'js-performance',
    name: 'Performance & Optimization',
    icon: '🚀',
    category: 'JavaScript/TypeScript',
    description: 'Memory management, optimization, and best practices.',
    order: 5,
    problems: [
      { id: 'jsp-1', title: 'Memory Leaks & Garbage Collection', difficulty: 'Hard', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Tools/Memory', status: 'todo' },
      { id: 'jsp-2', title: 'Performance Optimization Tips', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/Performance', status: 'todo' },
      { id: 'jsp-3', title: 'Debouncing & Throttling', difficulty: 'Medium', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/Performance', status: 'todo' },
      { id: 'jsp-4', title: 'Web Workers & Threading', difficulty: 'Hard', leetcodeUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API', status: 'todo' },
      { id: 'jsp-5', title: 'Lazy Loading & Code Splitting', difficulty: 'Medium', leetcodeUrl: 'https://webpack.js.org/guides/code-splitting/', status: 'todo' },
    ]
  }
];
