# 🚀 Interview Prep Tracker (Senior Edition)

A professional-grade **interview preparation dashboard** built with Angular 17. This application is designed to track progress across multiple high-impact domains including Data Structures & Algorithms (DSA), System Architecture, AI Engineering, DevOps, Database Management, and specific language/framework deep-dives (Angular, JavaScript, Python).

---

## 📊 Content Coverage

The tracker is pre-populated with curated, up-to-date content designed for senior-level interview preparation in 2026.

| Domain | Tracks / Structure | Core Focus |
|:---|:---|:---|
| **DSA** | Topic-based | Arrays, Two Pointers, Graphs, DP. Expanded with a comprehensive set of foundational "Easy" problems to build pacing. |
| **System Design** | 7-Phase Roadmap | Split into **Learning Path** and **Practice Path**. Covers Scalability, Storage, Distributed Systems, API Design, and Real-world Case Studies. |
| **AI Engineering** | 6-Layer Curriculum | *New for 2026!* LLM Fundamentals, Prompt/Context Engineering, RAG, Agentic Workflows, AI System Design, and AI-Native SDLC. |
| **DevOps & CI/CD** | Dual-Track | Docker, Kubernetes Architecture, Jenkins Pipelines, and Infrastructure as Code basics. |
| **Angular** | Dual-Track | Modern v17+ focus: Signals, new Control Flow (`@if`, `@for`), Standalone Components, RxJS Interop, and Performance (SSR). |
| **DBMS/SQL** | Topic-based | ACID, Indexing, Query Optimization, Concurrency. |
| **JS/TS** | Topic-based | Event Loop, Prototypal Inheritance, Type Safety. |
| **Python** | Topic-based | AsyncIO, GIL, Metaclasses, Memory Management. |

---

## ✨ Key Features

- **Split-Track Learning**: System Design, AI Engineering, DevOps, and Angular feature dedicated "Learning" (theory/fundamentals) and "Practice" (real-world implementation) paths.
- **GitHub-style Contribution Calendar**: A 12-week heatmap visualization of your study consistency located in the dashboard sidebar, mapping daily solved problems to color intensity levels.
- **Daily Activity Tracker**: An infinite scrolling timeline that logs every problem you solve with its exact timestamp, grouped by day.
- **Smart Study Assistant**: A highly-intelligent floating popup that automatically recommends your next study topic. It traverses your curriculum sequentially, prioritizing "In Progress" and "Revisit" items before guiding you to the next logical "Todo".
- **Deep Linking & Routing**: Fully routable application. Bookmark your exact progress state, category dashboard, or specific topic problem list using standard URLs.
- **Pomodoro Focus Timer**: Integrated standalone productivity timer (`/timer`) with Focus (25m), Short Break (5m), and Long Break (15m) modes to structure your study sessions.
- **Modern UI & Theming**: Polished "Indigo/Slate" theme with smooth animations, dark/light mode support (featuring a low-strain "Parchment" light mode), and an immersive CSS grid dashboard layout.
- **Local Persistence**: Zero-setup, privacy-first `localStorage` tracking ensures your data never leaves your browser.

---

## 🛠 Tech Stack & Architecture

### Frontend
- **Framework**: Angular 17 (Standalone Components)
- **State Management**: **Angular Signals** (`signal`, `computed`, `effect`)
- **Routing**: Angular Router for deep-linking (`provideRouter`, `withComponentInputBinding`).
- **Styling**: Vanilla SCSS with **CSS Custom Properties** (Variables) for theming.
- **Persistence**: `localStorage` (Synchronized via `TrackerService`)

### Architecture
The project follows a **Service-with-Signals** pattern:
- **`TrackerService`**: The single source of truth. It manages the global state of all topics, computes the daily activity log, and runs the Study Assistant recommendation algorithm.
- **`ThemeService`**: Manages user preference for Dark/Light mode, persisting the choice and applying the `data-theme` attribute to the document.
- **Reactive Flow**: Changes in `TrackerService` signals automatically propagate to the `computed` stats in the dashboards, updating progress rings and the contribution calendar instantly.

---

## 📂 Project Structure Reference

```text
src/app/
├── components/
│   ├── category-dashboard/   # Entry point: Main layout, Activity Log, and Heatmap Calendar
│   ├── stats-dashboard/      # Category detail: Dual-track (Learning/Practice) layout
│   ├── problem-list/         # Implementation: Filters, Search, and Problem table
│   ├── pomodoro/             # Standalone Focus Timer (routed to /timer)
│   ├── study-assistant/      # Smart recommendation popup component
│   └── header/               # Navigation, Timer link, Theme toggle, and Global stats
├── data/                     # Content Definitions (TypeScript constants)
│   ├── dsa-problems.data.ts
│   ├── system-design-problems.data.ts
│   ├── ai-engineering.data.ts
│   ├── devops-problems.data.ts
│   └── angular-problems.data.ts
├── models/
│   └── dsa.models.ts         # Centralized Types (Topic, TopicSubType, Problem, Status)
└── services/
    ├── tracker.service.ts    # Business Logic, State persistence, and Recommendation Engine
    └── theme.service.ts      # Theme management logic
```

---

## 📖 Detailed Usage Guide

### 1. Navigation Flow
The app uses a hierarchical routing model:
1. **Level 1 (Global)**: `/` - `CategoryDashboard` shows progress across all 8 domains and your Activity Timeline/Calendar.
2. **Level 2 (Domain)**: `/category/:category` - `StatsDashboard` provides a visual breakdown of a specific category, displaying Learning and Practice tracks where applicable.
3. **Level 3 (Topic)**: `/category/:category/topic/:topicId` - `ProblemList` provides a filtered view of specific problems with notes management.
4. **Focus Mode**: `/timer` - Standalone Pomodoro timer accessible via the header.

### 2. Status States
Each problem can be moved through a lifecycle:
- `○ Todo`: Initial state.
- `● In Progress`: Actively studying/solving. (High priority for the Study Assistant).
- `✓ Done`: Completed and understood. (Triggers a timestamp log for the Activity Tracker).
- `↩ Revisit`: Flagged for review (especially useful for spaced repetition).

### 3. Notes Management
Each problem includes a built-in markdown-friendly notes area. 
- **Auto-save**: Notes are saved to `localStorage` on every change.
- **Use Case**: Best for storing time/space complexity, edge cases, or code snippets for reference.

### 4. Data Persistence
Your data never leaves your browser. 
- **Storage**: JSON-serialized state in `localStorage`.
- **Note**: Modifying the source `*.data.ts` files will automatically append new curriculum items without destroying your previously saved progress!

---

## 🧩 Data Schema (Reference)

If you wish to add custom problems, follow this `Problem` interface in `dsa.models.ts`:

```typescript
export interface Problem {
  id: string;          // Unique identifier
  title: string;       // Display name
  difficulty: 'Easy' | 'Medium' | 'Hard';
  leetcodeUrl: string; // Direct link or reference URL
  status: 'todo' | 'in-progress' | 'done' | 'revisit';
  notes?: string;      // Optional user notes
  solvedAt?: string;   // Timestamp (ISO) for Activity Calendar
}

export type TopicSubType = 'learning' | 'practice'; // Used for dual-track categories
```

---

## 💻 Development

```bash
# Install dependencies
npm install

# Run application (Development Server)
npm start

# Build for production
npm run build
```