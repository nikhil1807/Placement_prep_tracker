import { Topic } from '../models/dsa.models';

export const DBMS_SQL_DATA: Topic[] = [
  {
    id: 'sql-basics',
    name: 'SQL Fundamentals',
    icon: '📊',
    category: 'DBMS/SQL',
    description: 'Core SQL concepts and queries.',
    order: 1,
    problems: [
      { id: 'sqlb-1', title: 'Write SQL Queries', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/combine-two-tables/', status: 'todo' },
      { id: 'sqlb-2', title: 'Second Highest Salary', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/second-highest-salary/', status: 'todo' },
      { id: 'sqlb-3', title: 'Department Highest Salary', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/department-highest-salary/', status: 'todo' },
      { id: 'sqlb-4', title: 'Employees Earning More Than Managers', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/employees-earning-more-than-their-managers/', status: 'todo' },
      { id: 'sqlb-5', title: 'Duplicate Emails', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/duplicate-emails/', status: 'todo' },
    ]
  },
  {
    id: 'sql-advanced-queries',
    name: 'Advanced Queries',
    icon: '🔍',
    category: 'DBMS/SQL',
    description: 'Complex joins, subqueries, and window functions.',
    order: 2,
    problems: [
      { id: 'sqla-1', title: 'Rank Scores', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/rank-scores/', status: 'todo' },
      { id: 'sqla-2', title: 'Consecutive Numbers', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/consecutive-numbers/', status: 'todo' },
      { id: 'sqla-3', title: 'Trips and Users', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/trips-and-users/', status: 'todo' },
      { id: 'sqla-4', title: 'Department Top Three Salaries', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/department-top-three-salaries/', status: 'todo' },
      { id: 'sqla-5', title: 'Human Traffic of Stadium', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/human-traffic-of-stadium/', status: 'todo' },
      { id: 'sqla-6', title: 'Nth Highest Salary', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/nth-highest-salary/', status: 'todo' },
    ]
  },
  {
    id: 'sql-optimization',
    name: 'Indexing & Optimization',
    icon: '⚡',
    category: 'DBMS/SQL',
    description: 'Indexes, query optimization, and performance tuning.',
    order: 3,
    problems: [
      { id: 'sqlopt-1', title: 'Query Optimization', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
      { id: 'sqlopt-2', title: 'Understanding EXPLAIN Plan', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
      { id: 'sqlopt-3', title: 'Index Design', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
      { id: 'sqlopt-4', title: 'Partition Strategies', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
      { id: 'sqlopt-5', title: 'Deadlock Prevention', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
    ]
  },
  {
    id: 'sql-transactions',
    name: 'Transactions & Concurrency',
    icon: '🔄',
    category: 'DBMS/SQL',
    description: 'ACID properties, isolation levels, and locking.',
    order: 4,
    problems: [
      { id: 'sqltr-1', title: 'ACID Properties', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
      { id: 'sqltr-2', title: 'Isolation Levels', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
      { id: 'sqltr-3', title: 'Optimistic vs Pessimistic Locking', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
      { id: 'sqltr-4', title: 'Race Conditions', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
      { id: 'sqltr-5', title: 'Two-Phase Commit', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/', status: 'todo' },
    ]
  }
];
