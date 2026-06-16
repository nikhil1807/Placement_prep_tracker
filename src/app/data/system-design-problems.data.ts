import { Topic } from '../models/dsa.models';

export const SYSTEM_DESIGN_DATA: Topic[] = [
  // --- LEARNING TRACK ---
  {
    id: 'sd-learn-basics',
    name: 'Core Foundations (2026)',
    icon: '🏗️',
    category: 'System Design',
    subType: 'learning',
    description: 'The horizontal scaling and consistency foundations for modern cloud-native systems.',
    order: 1,
    problems: [
      { id: 'sdl-1', title: 'Horizontal vs Vertical Scaling', difficulty: 'Easy', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#horizontal-scaling', status: 'todo' },
      { id: 'sdl-2', title: 'Consistent Hashing & Load Balancing', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#load-balancer', status: 'todo' },
      { id: 'sdl-3', title: 'CAP vs PACELC Theorem', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#cap-theorem', status: 'todo' },
      { id: 'sdl-4', title: 'DNS, CDNs & Edge Computing', difficulty: 'Easy', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#content-delivery-network', status: 'todo' },
    ]
  },
  {
    id: 'sd-learn-ai-infra',
    name: 'AI/ML Infrastructure (2026)',
    icon: '🤖',
    category: 'System Design',
    subType: 'learning',
    description: 'Infrastructure for LLMs, Agentic workflows, and Vector Search.',
    order: 2,
    problems: [
      { id: 'sdlai-1', title: 'RAG Architecture & Vector Databases', difficulty: 'Medium', leetcodeUrl: 'https://www.pinecone.io/learn/vector-database/', status: 'todo' },
      { id: 'sdlai-2', title: 'Agentic Control Loops (Observe-Think-Act)', difficulty: 'Hard', leetcodeUrl: 'https://blog.langchain.dev/planning-agents/', status: 'todo' },
      { id: 'sdlai-3', title: 'Production Inference: Continuous Batching & Speculative Decoding', difficulty: 'Hard', leetcodeUrl: 'https://www.anyscale.com/blog/continuous-batching-llm-inference', status: 'todo' },
      { id: 'sdlai-4', title: 'Semantic Caching with Vector Similarity', difficulty: 'Medium', leetcodeUrl: 'https://redis.io/blog/llm-caching-strategies/', status: 'todo' },
      { id: 'sdlai-5', title: 'Guardrails & LLM Safety Interceptors', difficulty: 'Medium', leetcodeUrl: 'https://www.guardrailsai.com/docs/', status: 'todo' },
    ]
  },
  {
    id: 'sd-learn-db',
    name: 'Modern Data Storage',
    icon: '💾',
    category: 'System Design',
    subType: 'learning',
    description: 'Deep dive into distributed databases and transaction models.',
    order: 3,
    problems: [
      { id: 'sdldb-1', title: 'SQL vs NoSQL vs NewSQL', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#relational-database-management-system-rdbms', status: 'todo' },
      { id: 'sdldb-2', title: 'Database Indexing: B-Trees vs LSM-Trees', difficulty: 'Hard', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#index', status: 'todo' },
      { id: 'sdldb-3', title: 'Distributed Transactions (Saga Pattern & 2PC)', difficulty: 'Hard', leetcodeUrl: 'https://microservices.io/patterns/data/saga.html', status: 'todo' },
      { id: 'sdldb-4', title: 'Quorum-based Replication & Consensus (Paxos/Raft)', difficulty: 'Hard', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#leaderless-replication', status: 'todo' },
    ]
  },
  {
    id: 'sd-learn-comm',
    name: 'Distributed Communication',
    icon: '📡',
    category: 'System Design',
    subType: 'learning',
    description: 'Protocols, Message Queues, and Service Meshes.',
    order: 4,
    problems: [
      { id: 'sdlm-1', title: 'API Design: REST, gRPC, & GraphQL', difficulty: 'Medium', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#communication', status: 'todo' },
      { id: 'sdlm-2', title: 'Event Streaming (Kafka) vs Message Queues (RabbitMQ)', difficulty: 'Hard', leetcodeUrl: 'https://github.com/donnemartin/system-design-primer#asynchronism', status: 'todo' },
      { id: 'sdlm-3', title: 'Service Mesh, Sidecars & API Gateways', difficulty: 'Hard', leetcodeUrl: 'https://aws.amazon.com/microservices/', status: 'todo' },
    ]
  },
  {
    id: 'sd-learn-ops',
    name: 'Senior Reliability & Ops',
    icon: '🛡️',
    category: 'System Design',
    subType: 'learning',
    description: 'Observability, Resiliency, and Global Deployments.',
    order: 5,
    problems: [
      { id: 'sdls-1', title: 'The 3 Pillars of Observability (OpenTelemetry)', difficulty: 'Medium', leetcodeUrl: 'https://opentelemetry.io/docs/concepts/signals/', status: 'todo' },
      { id: 'sdls-2', title: 'Circuit Breakers & Graceful Degradation', difficulty: 'Medium', leetcodeUrl: 'https://martinfowler.com/bliki/CircuitBreaker.html', status: 'todo' },
      { id: 'sdls-3', title: 'Zero-Downtime Deployments (Blue-Green/Canary)', difficulty: 'Easy', leetcodeUrl: 'https://martinfowler.com/bliki/BlueGreenDeployment.html', status: 'todo' },
      { id: 'sdls-4', title: 'OAuth2, OIDC & Distributed Auth', difficulty: 'Hard', leetcodeUrl: 'https://auth0.com/docs/get-started/authentication-and-authorization', status: 'todo' },
    ]
  },

  // --- PRACTICE TRACK ---
  {
    id: 'sd-prac-ai',
    name: 'AI-First System Design',
    icon: '🧠',
    category: 'System Design',
    subType: 'practice',
    description: 'Modern 2026 AI-driven system challenges.',
    order: 6,
    problems: [
      { id: 'sdpai-1', title: 'Design an Autonomous Coding Agent', difficulty: 'Hard', leetcodeUrl: 'https://github.com/features/copilot', status: 'todo' },
      { id: 'sdpai-2', title: 'Design a Multi-Modal RAG for Enterprise Search', difficulty: 'Hard', leetcodeUrl: 'https://www.pinecone.io/learn/vector-database/', status: 'todo' },
      { id: 'sdpai-3', title: 'Design a Distributed LLM Serving Layer', difficulty: 'Hard', leetcodeUrl: 'https://www.anyscale.com/blog/continuous-batching-llm-inference', status: 'todo' },
      { id: 'sdpai-4', title: 'Design an AI Guardrail Proxy', difficulty: 'Medium', leetcodeUrl: 'https://www.guardrailsai.com/', status: 'todo' },
    ]
  },
  {
    id: 'sd-prac-classic',
    name: 'Standard Practice',
    icon: '🛠️',
    category: 'System Design',
    subType: 'practice',
    description: 'Fundamental large-scale system designs.',
    order: 7,
    problems: [
      { id: 'sdp-1', title: 'Design a Global URL Shortener', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/design-tinyurl/', status: 'todo' },
      { id: 'sdp-2', title: 'Design a Web Crawler at Scale', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124671/', status: 'todo' },
      { id: 'sdp-3', title: 'Design a Global Rate Limiter', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/design-hit-counter/', status: 'todo' },
    ]
  },
  {
    id: 'sd-prac-social',
    name: 'Social & Real-time Systems',
    icon: '📱',
    category: 'System Design',
    subType: 'practice',
    description: 'High-concurrency user-facing applications.',
    order: 8,
    problems: [
      { id: 'sdps-1', title: 'Design Twitter/X (Timeline & Celebrity Prob)', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/design-twitter/', status: 'todo' },
      { id: 'sdps-2', title: 'Design WhatsApp (Real-time Messaging)', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124651/Design-WhatsApp', status: 'todo' },
      { id: 'sdps-3', title: 'Design Uber (Geospatial & Marketplace)', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/356960/Design-Uber', status: 'todo' },
      { id: 'sdps-4', title: 'Design YouTube/Netflix (Video Streaming)', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124642/', status: 'todo' },
    ]
  },
  {
    id: 'sd-prac-fintech',
    name: 'Fintech & Storage Platforms',
    icon: '💰',
    category: 'System Design',
    subType: 'practice',
    description: 'Infrastructure and transaction-critical systems.',
    order: 9,
    problems: [
      { id: 'sdpf-1', title: 'Design a Distributed Payment System', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/system-design/124657/Design-a-Payment-System', status: 'todo' },
      { id: 'sdpf-2', title: 'Design Google Drive (Distributed Storage)', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/discuss/interview-question/124653/Design-Dropbox', status: 'todo' },
      { id: 'sdpf-3', title: 'Design a Distributed Cache (Redis-like)', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/lru-cache/', status: 'todo' },
    ]
  }
];
