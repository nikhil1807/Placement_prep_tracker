import { Topic } from '../models/dsa.models';

export const AI_ENGINEERING_DATA: Topic[] = [
  // LAYER 1: LLM FUNDAMENTALS
  {
    id: 'ai-llm-fundamentals',
    name: 'Layer 1: LLM Fundamentals',
    icon: '🧩',
    category: 'AI Engineering',
    subType: 'learning',
    description: 'Core concepts behind Large Language Models.',
    order: 1,
    problems: [
      { id: 'aif-1', title: 'What is an LLM? (Next-token prediction, Autoregressive)', difficulty: 'Easy', leetcodeUrl: 'https://karpathy.ai/zero-to-hero.html', status: 'todo' },
      { id: 'aif-2', title: 'Tokenization: Tokens vs Words & Context Windows', difficulty: 'Easy', leetcodeUrl: 'https://platform.openai.com/tokenizer', status: 'todo' },
      { id: 'aif-3', title: 'Embeddings: Vector representation & Semantic Similarity', difficulty: 'Easy', leetcodeUrl: 'https://platform.openai.com/docs/guides/embeddings', status: 'todo' },
      { id: 'aif-4', title: 'Transformers: Self-Attention (Q/K/V) & Positional Encoding', difficulty: 'Hard', leetcodeUrl: 'https://jalammar.github.io/illustrated-transformer/', status: 'todo' },
      { id: 'aif-5', title: 'Training Lifecycle: Pretraining, Fine-tuning, RLHF', difficulty: 'Medium', leetcodeUrl: 'https://huggingface.co/learn/nlp-course/', status: 'todo' },
      { id: 'aif-6', title: 'Inference: Temperature, Top-K, Top-P Sampling', difficulty: 'Medium', leetcodeUrl: 'https://platform.openai.com/docs/guides/text-generation', status: 'todo' },
      { id: 'aif-7', title: 'Hallucinations: Why they happen & Mitigation', difficulty: 'Medium', leetcodeUrl: 'https://www.rungalileo.io/blog/mastering-llm-hallucinations', status: 'todo' },
    ]
  },
  // LAYER 2: PROMPT & CONTEXT ENGINEERING
  {
    id: 'ai-prompt-engineering',
    name: 'Layer 2: Prompt & Context',
    icon: '✍️',
    category: 'AI Engineering',
    subType: 'learning',
    description: 'Mastering how to control and ground LLM outputs.',
    order: 2,
    problems: [
      { id: 'aip-1', title: 'Basics: Zero-shot, Few-shot, Chain of Thought', difficulty: 'Easy', leetcodeUrl: 'https://www.promptingguide.ai/', status: 'todo' },
      { id: 'aip-2', title: 'Structured Outputs: JSON Schemas & Function Calling', difficulty: 'Medium', leetcodeUrl: 'https://platform.openai.com/docs/guides/structured-outputs', status: 'todo' },
      { id: 'aip-3', title: 'Context Engineering: Compression & Prioritization', difficulty: 'Medium', leetcodeUrl: 'https://anthropic.com/news/context-window-optimization', status: 'todo' },
      { id: 'aip-4', title: 'Prompt Architecture: System vs User vs Tool Prompts', difficulty: 'Medium', leetcodeUrl: 'https://docs.anthropic.com/claude/docs/system-prompts', status: 'todo' },
      { id: 'aip-5', title: 'Reflection Loops: Self-critique & Verification cycles', difficulty: 'Hard', leetcodeUrl: 'https://blog.langchain.dev/reflection-agents/', status: 'todo' },
    ]
  },
  // LAYER 3: AI ENGINEERING (RAG)
  {
    id: 'ai-rag-engineering',
    name: 'Layer 3: AI Engineering (RAG)',
    icon: '📚',
    category: 'AI Engineering',
    subType: 'learning',
    description: 'Retrieval Augmented Generation and Knowledge Grounding.',
    order: 3,
    problems: [
      { id: 'air-1', title: 'RAG Fundamentals & Knowledge Grounding', difficulty: 'Medium', leetcodeUrl: 'https://www.pinecone.io/learn/retrieval-augmented-generation/', status: 'todo' },
      { id: 'air-2', title: 'Vector Databases: FAISS, Chroma, Pinecone', difficulty: 'Medium', leetcodeUrl: 'https://www.pinecone.io/learn/vector-database/', status: 'todo' },
      { id: 'air-3', title: 'Chunking Strategies: Fixed vs Semantic vs Recursive', difficulty: 'Medium', leetcodeUrl: 'https://www.pinecone.io/learn/chunking-strategies/', status: 'todo' },
      { id: 'air-4', title: 'Re-ranking: Cross Encoders & Relevance Improvement', difficulty: 'Hard', leetcodeUrl: 'https://www.cohere.com/blog/rerank', status: 'todo' },
      { id: 'air-5', title: 'AI Memory Systems: Short vs Long-term Memory', difficulty: 'Hard', leetcodeUrl: 'https://python.langchain.com/docs/modules/memory/', status: 'todo' },
      { id: 'air-6', title: 'MCP (Model Context Protocol) Integration', difficulty: 'Hard', leetcodeUrl: 'https://modelcontextprotocol.io/', status: 'todo' },
    ]
  },
  // LAYER 4: AGENTIC ENGINEERING
  {
    id: 'ai-agentic-engineering',
    name: 'Layer 4: Agentic Engineering',
    icon: '🤖',
    category: 'AI Engineering',
    subType: 'learning',
    description: 'Autonomous agents and multi-agent systems.',
    order: 4,
    problems: [
      { id: 'aia-1', title: 'Agent Architecture: Planner, Executor, Memory, Tools', difficulty: 'Hard', leetcodeUrl: 'https://lilianweng.github.io/posts/2023-06-23-agent/', status: 'todo' },
      { id: 'aia-2', title: 'Planning Loops: Goal Decomposition & Sequencing', difficulty: 'Hard', leetcodeUrl: 'https://blog.langchain.dev/planning-agents/', status: 'todo' },
      { id: 'aia-3', title: 'Multi-Agent Systems: Coordination & Delegation', difficulty: 'Hard', leetcodeUrl: 'https://www.deeplearning.ai/short-courses/ai-agentic-workflows-with-crewai/', status: 'todo' },
      { id: 'aia-4', title: 'Human-in-the-Loop & Approval Workflows', difficulty: 'Medium', leetcodeUrl: 'https://python.langchain.com/docs/use_cases/human_in_the_loop/', status: 'todo' },
      { id: 'aia-5', title: 'Agent Evaluation: Reliability, Cost, Latency', difficulty: 'Hard', leetcodeUrl: 'https://www.langchain.com/langsmith', status: 'todo' },
    ]
  },
  // LAYER 5: AI SYSTEM DESIGN (INTERVIEW PREP)
  {
    id: 'ai-system-design',
    name: 'Layer 5: AI System Design',
    icon: '🏛️',
    category: 'AI Engineering',
    subType: 'practice',
    description: 'Interview-style AI architecture questions.',
    order: 5,
    problems: [
      { id: 'aisd-1', title: 'Design ChatGPT / Enterprise Assistant', difficulty: 'Hard', leetcodeUrl: 'https://bytebytego.com/', status: 'todo' },
      { id: 'aisd-2', title: 'Design a RAG-based Doc Q&A System', difficulty: 'Hard', leetcodeUrl: 'https://www.pinecone.io/learn/vector-database/', status: 'todo' },
      { id: 'aisd-3', title: 'Design AI Customer Support with Escalation', difficulty: 'Medium', leetcodeUrl: 'https://blog.intercom.com/ai-customer-service/', status: 'todo' },
      { id: 'aisd-4', title: 'Cost Optimization: Model Routing & Caching', difficulty: 'Medium', leetcodeUrl: 'https://github.com/BerriAI/litellm', status: 'todo' },
      { id: 'aisd-5', title: 'Latency Optimization: Streaming & Parallelization', difficulty: 'Medium', leetcodeUrl: 'https://platform.openai.com/docs/guides/text-generation/streaming', status: 'todo' },
      { id: 'aisd-6', title: 'AI Observability: Monitoring & Tracing', difficulty: 'Medium', leetcodeUrl: 'https://opentelemetry.io/docs/concepts/signals/', status: 'todo' },
    ]
  },
  // LAYER 6: AI-NATIVE DEVELOPMENT
  {
    id: 'ai-native-dev',
    name: 'Layer 6: AI-Native Development',
    icon: '💻',
    category: 'AI Engineering',
    subType: 'learning',
    description: 'The future of the software development lifecycle (AISDLC).',
    order: 6,
    problems: [
      { id: 'aind-1', title: 'AI-Native SDLC: Requirement to Deployment', difficulty: 'Medium', leetcodeUrl: 'https://cursor.com/', status: 'todo' },
      { id: 'aind-2', title: 'Context Engineering for Large Codebases', difficulty: 'Hard', leetcodeUrl: 'https://docs.cursor.com/context/codebase-indexing', status: 'todo' },
      { id: 'aind-3', title: 'AI Code Review & Security Systems', difficulty: 'Medium', leetcodeUrl: 'https://github.com/features/copilot', status: 'todo' },
      { id: 'aind-4', title: 'Claude Code / Cursor / Windsurf Workflows', difficulty: 'Easy', leetcodeUrl: 'https://www.anthropic.com/claude/code', status: 'todo' },
    ]
  }
];
