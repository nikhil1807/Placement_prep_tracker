import { Topic } from '../models/dsa.models';

export const PYTHON_DATA: Topic[] = [
  {
    id: 'py-fundamentals',
    name: 'Python Fundamentals',
    icon: '🐍',
    category: 'Python',
    description: 'Core Python concepts and syntax.',
    order: 1,
    problems: [
      { id: 'pyf-1', title: 'Data Types & Collections', difficulty: 'Easy', leetcodeUrl: 'https://docs.python.org/3/tutorial/datastructures.html', status: 'todo' },
      { id: 'pyf-2', title: 'List Comprehensions & Generators', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions', status: 'todo' },
      { id: 'pyf-3', title: 'Functions & *args, **kwargs', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions', status: 'todo' },
      { id: 'pyf-4', title: 'Iterators & Iterables', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/tutorial/classes.html#iterators', status: 'todo' },
      { id: 'pyf-5', title: 'Lambda Functions', difficulty: 'Easy', leetcodeUrl: 'https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions', status: 'todo' },
      { id: 'pyf-6', title: 'Map, Filter, Reduce', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/library/functions.html#map', status: 'todo' },
    ]
  },
  {
    id: 'py-oop',
    name: 'OOP & Advanced',
    icon: '🎯',
    category: 'Python',
    description: 'Object-Oriented Programming and advanced concepts.',
    order: 2,
    problems: [
      { id: 'pyoop-1', title: 'Classes, Objects & Methods', difficulty: 'Easy', leetcodeUrl: 'https://docs.python.org/3/tutorial/classes.html', status: 'todo' },
      { id: 'pyoop-2', title: 'Inheritance & Polymorphism', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/tutorial/classes.html#inheritance', status: 'todo' },
      { id: 'pyoop-3', title: 'Magic Methods & Dunder', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/reference/datamodel.html', status: 'todo' },
      { id: 'pyoop-4', title: 'Properties & Descriptors', difficulty: 'Hard', leetcodeUrl: 'https://docs.python.org/3/howto/descriptor.html', status: 'todo' },
      { id: 'pyoop-5', title: 'Metaclasses', difficulty: 'Hard', leetcodeUrl: 'https://docs.python.org/3/reference/datamodel.html#metaclasses', status: 'todo' },
      { id: 'pyoop-6', title: 'Abstract Base Classes', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/library/abc.html', status: 'todo' },
    ]
  },
  {
    id: 'py-async',
    name: 'Async & Concurrency',
    icon: '⚡',
    category: 'Python',
    description: 'Asyncio, Threading, Multiprocessing.',
    order: 3,
    problems: [
      { id: 'pyasync-1', title: 'Async/Await in Python', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/library/asyncio.html', status: 'todo' },
      { id: 'pyasync-2', title: 'Threading vs Multiprocessing', difficulty: 'Hard', leetcodeUrl: 'https://docs.python.org/3/library/threading.html', status: 'todo' },
      { id: 'pyasync-3', title: 'GIL & Thread Safety', difficulty: 'Hard', leetcodeUrl: 'https://docs.python.org/3/faq/library.html#what-is-the-global-interpreter-lock', status: 'todo' },
      { id: 'pyasync-4', title: 'Coroutines & Event Loops', difficulty: 'Hard', leetcodeUrl: 'https://docs.python.org/3/library/asyncio.html', status: 'todo' },
      { id: 'pyasync-5', title: 'Lock & Semaphore', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/library/threading.html#lock-objects', status: 'todo' },
    ]
  },
  {
    id: 'py-testing-debugging',
    name: 'Testing & Debugging',
    icon: '🧪',
    category: 'Python',
    description: 'Unit testing, mocking, and debugging.',
    order: 4,
    problems: [
      { id: 'pytd-1', title: 'Unit Testing with unittest', difficulty: 'Easy', leetcodeUrl: 'https://docs.python.org/3/library/unittest.html', status: 'todo' },
      { id: 'pytd-2', title: 'pytest Framework', difficulty: 'Medium', leetcodeUrl: 'https://docs.pytest.org/', status: 'todo' },
      { id: 'pytd-3', title: 'Mocking & Patching', difficulty: 'Medium', leetcodeUrl: 'https://docs.python.org/3/library/unittest.mock.html', status: 'todo' },
      { id: 'pytd-4', title: 'Debugging with pdb', difficulty: 'Easy', leetcodeUrl: 'https://docs.python.org/3/library/pdb.html', status: 'todo' },
      { id: 'pytd-5', title: 'Profiling & Performance', difficulty: 'Hard', leetcodeUrl: 'https://docs.python.org/3/library/profile.html', status: 'todo' },
    ]
  },
  {
    id: 'py-data-structures',
    name: 'Data Structures Problems',
    icon: '📦',
    category: 'Python',
    description: 'Common Python DSA problems.',
    order: 5,
    problems: [
      { id: 'pyds-1', title: 'Two Sum', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/two-sum/', status: 'todo' },
      { id: 'pyds-2', title: 'Longest Substring Without Repeating', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', status: 'todo' },
      { id: 'pyds-3', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/', status: 'todo' },
      { id: 'pyds-4', title: 'LRU Cache', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/lru-cache/', status: 'todo' },
      { id: 'pyds-5', title: 'Design System', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/design-twitter/', status: 'todo' },
    ]
  }
];
