import { Topic } from '../models/dsa.models';

export const SYSTEM_DESIGN_DATA: Topic[] = [
  // --- PHASE 1: FUNDAMENTALS ---
  {
    id: 'sd-phase-1',
    name: 'Phase 1: Fundamentals',
    icon: '🏗️',
    category: 'System Design',
    subType: 'learning',
    description: 'Week 1-2: The core building blocks of every system.',
    order: 1,
    problems: [
      { id: 'sdf-1', title: 'Scalability: Vertical vs Horizontal & Statelessness', difficulty: 'Easy', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#horizontal-scaling', status: 'todo' },
      { id: 'sdf-2', title: 'Load Balancing: Layer 4 vs 7 & Algorithms', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#load-balancer', status: 'todo' },
      { id: 'sdf-3', title: 'Caching: Strategies (Aside, Through, Back) & Eviction', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#cache', status: 'todo' },
      { id: 'sdf-4', title: 'CDN: Edge Servers & Content Replication', difficulty: 'Easy', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#content-delivery-network', status: 'todo' },
      { id: 'sdf-5', title: 'Databases: SQL vs NoSQL, Replication & Sharding', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#relational-database-management-system-rdbms', status: 'todo' },
      { id: 'sdf-6', title: 'CAP Theorem: Consistency vs Availability', difficulty: 'Easy', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#cap-theorem', status: 'todo' },
    ]
  },

  // --- PHASE 2: DISTRIBUTED SYSTEMS ---
  {
    id: 'sd-phase-2',
    name: 'Phase 2: Distributed Systems',
    icon: '🕸️',
    category: 'System Design',
    subType: 'learning',
    description: 'Week 3: Mastering asynchronous and distributed communication.',
    order: 2,
    problems: [
      { id: 'sdds-1', title: 'Message Queues: Kafka, RabbitMQ, SQS', difficulty: 'Hard', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#asynchronism', status: 'todo' },
      { id: 'sdds-2', title: 'Event Driven Architecture: Event Sourcing & CQRS', difficulty: 'Hard', leetcodeUrl: 'https://martinfowler.com/articles/gateway-pattern.html', status: 'todo' },
      { id: 'sdds-3', title: 'Distributed Transactions: 2PC vs Saga Pattern', difficulty: 'Hard', leetcodeUrl: 'https://microservices.io/patterns/data/saga.html', status: 'todo' },
      { id: 'sdds-4', title: 'Consistency Models: Strong, Eventual, Quorum', difficulty: 'Hard', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#consistency-patterns', status: 'todo' },
    ]
  },

  // --- PHASE 3: API & SERVICE DESIGN ---
  {
    id: 'sd-phase-3',
    name: 'Phase 3: API & Service Design',
    icon: '🔌',
    category: 'System Design',
    subType: 'learning',
    description: 'Week 4: Designing robust interfaces and protection layers.',
    order: 3,
    problems: [
      { id: 'sdapi-1', title: 'API Design: REST vs gRPC vs GraphQL', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#communication', status: 'todo' },
      { id: 'sdapi-2', title: 'Idempotency in APIs (Payments)', difficulty: 'Medium', leetcodeUrl: 'https://stripe.com/docs/api/idempotency', status: 'todo' },
      { id: 'sdapi-3', title: 'Rate Limiting: Token Bucket, Sliding Window', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#rate-limiting', status: 'todo' },
      { id: 'sdapi-4', title: 'Authentication & Authorization: JWT, OAuth, SSO', difficulty: 'Hard', leetcodeUrl: 'https://auth0.com/docs/get-started/authentication-and-authorization', status: 'todo' },
    ]
  },

  // --- PHASE 4: STORAGE SYSTEMS ---
  {
    id: 'sd-phase-4',
    name: 'Phase 4: Storage Systems',
    icon: '📦',
    category: 'System Design',
    subType: 'learning',
    description: 'Week 5: Special purpose storage and data processing.',
    order: 4,
    problems: [
      { id: 'sdst-1', title: 'Blob Storage: S3, Object Storage, Multipart', difficulty: 'Medium', leetcodeUrl: 'https://aws.amazon.com/s3/', status: 'todo' },
      { id: 'sdst-2', title: 'Search Systems: Inverted Index, Elasticsearch', difficulty: 'Hard', leetcodeUrl: 'https://www.elastic.co/guide/en/elasticsearch/reference/current/index.html', status: 'todo' },
      { id: 'sdst-3', title: 'Data Warehousing: ETL/ELT, Snowflake, Data Lakes', difficulty: 'Hard', leetcodeUrl: 'https://www.snowflake.com/en/data-cloud/data-warehouse/', status: 'todo' },
    ]
  },

  // --- PHASE 5: RELIABILITY & OBSERVABILITY ---
  {
    id: 'sd-phase-5',
    name: 'Phase 5: Reliability & Ops',
    icon: '🛡️',
    category: 'System Design',
    subType: 'learning',
    description: 'Week 6: Monitoring, Tracing, and Resiliency patterns.',
    order: 5,
    problems: [
      { id: 'sdro-1', title: 'Monitoring: Metrics, Prometheus, Grafana', difficulty: 'Medium', leetcodeUrl: 'https://prometheus.io/docs/introduction/overview/', status: 'todo' },
      { id: 'sdro-2', title: 'Logging: Structured Logging & ELK Stack', difficulty: 'Medium', leetcodeUrl: 'https://www.elastic.co/what-is/elk-stack', status: 'todo' },
      { id: 'sdro-3', title: 'Tracing: Distributed Tracing & OpenTelemetry', difficulty: 'Medium', leetcodeUrl: 'https://opentelemetry.io/docs/concepts/signals/', status: 'todo' },
      { id: 'sdro-4', title: 'Circuit Breakers: Retry, Timeout, Backoff', difficulty: 'Medium', leetcodeUrl: 'https://martinfowler.com/bliki/CircuitBreaker.html', status: 'todo' },
    ]
  },

  // --- PHASE 6: CORE DESIGN PATTERNS ---
  {
    id: 'sd-phase-6',
    name: 'Phase 6: Core Design Patterns',
    icon: '🎨',
    category: 'System Design',
    subType: 'learning',
    description: 'Week 7: High-level architectural patterns.',
    order: 6,
    problems: [
      { id: 'sdcp-1', title: 'Microservices: Service Discovery, API Gateway', difficulty: 'Hard', leetcodeUrl: 'https://microservices.io/', status: 'todo' },
      { id: 'sdcp-2', title: 'CQRS (Command Query Responsibility Segregation)', difficulty: 'Hard', leetcodeUrl: 'https://martinfowler.com/bliki/CQRS.html', status: 'todo' },
      { id: 'sdcp-3', title: 'Event Sourcing', difficulty: 'Hard', leetcodeUrl: 'https://martinfowler.com/eaaDev/EventSourcing.html', status: 'todo' },
      { id: 'sdcp-4', title: 'Pub/Sub Pattern', difficulty: 'Medium', leetcodeUrl: 'https://cloud.google.com/pubsub/docs/overview', status: 'todo' },
    ]
  },

  // --- PHASE 7: INTERVIEW DESIGN PROBLEMS ---
  {
    id: 'sd-phase-7-easy',
    name: 'Phase 7: Practice (Easy)',
    icon: '🟢',
    category: 'System Design',
    subType: 'practice',
    description: 'Applying basics to common entry-level designs.',
    order: 7,
    problems: [
      { id: 'sdpe-1', title: 'Design URL Shortener', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/design-tinyurl/', status: 'todo' },
      { id: 'sdpe-2', title: 'Design a Rate Limiter', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/design-hit-counter/', status: 'todo' },
      { id: 'sdpe-3', title: 'Design Pastebin', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/system-design/124651/Design-Pastebin', status: 'todo' },
      { id: 'sdpe-4', title: 'Design a Parking Lot', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/design-parking-system/', status: 'todo' },
    ]
  },
  {
    id: 'sd-phase-7-med',
    name: 'Phase 7: Practice (Medium)',
    icon: '🟡',
    category: 'System Design',
    subType: 'practice',
    description: 'Scaling services for millions of users.',
    order: 8,
    problems: [
      { id: 'sdpm-1', title: 'Design a Notification System', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/system-design/124566/Design-a-Notification-System', status: 'todo' },
      { id: 'sdpm-2', title: 'Design a Chat System (WhatsApp)', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124651/Design-WhatsApp', status: 'todo' },
      { id: 'sdpm-3', title: 'Design Instagram Feed', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124647/Design-Instagram', status: 'todo' },
      { id: 'sdpm-4', title: 'Design Dropbox / Google Drive', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124653/Design-Dropbox', status: 'todo' },
      { id: 'sdpm-5', title: 'Design Search Autocomplete', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/design-search-autocomplete-system/', status: 'todo' },
    ]
  },
  {
    id: 'sd-phase-7-adv',
    name: 'Phase 7: Practice (Advanced)',
    icon: '🔴',
    category: 'System Design',
    subType: 'practice',
    description: 'Complex, high-concurrency global systems.',
    order: 9,
    problems: [
      { id: 'sdpa-1', title: 'Design Uber / Lyft', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/356960/Design-Uber', status: 'todo' },
      { id: 'sdpa-2', title: 'Design YouTube / Netflix', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124642/', status: 'todo' },
      { id: 'sdpa-3', title: 'Design a Distributed Cache', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/lru-cache/', status: 'todo' },
      { id: 'sdpa-4', title: 'Design a Ticketmaster System', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124654/Design-Ticketmaster', status: 'todo' },
    ]
  }
];
