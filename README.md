# 🚀 Interview Prep Tracker (Senior Edition)

A professional-grade **interview preparation dashboard** built with Angular 17. This application is designed to track progress across multiple high-impact domains including Data Structures & Algorithms (DSA), System Architecture, Database Management, and specific language/framework deep-dives (Angular, JavaScript, Python).

---

## 📊 Content Coverage

The tracker is pre-populated with curated content designed for senior-level interview preparation.

| Domain | Topics | Items | Core Focus |
|:---|:---:|:---:|:---|
| **DSA** | 21 | 258 | NeetCode 150 + Advanced Patterns (Segment Trees, Graphs) |
| **System Design** | 4 | 21 | Scalability, Load Balancing, Messaging, CAP Theorem |
| **DBMS/SQL** | 4 | 21 | ACID, Indexing, Query Optimization, Concurrency |
| **Angular** | 5 | 29 | Signals, RxJS, Performance, Dependency Injection |
| **JS/TS** | 5 | 27 | Event Loop, Prototypal Inheritance, Type Safety |
| **Python** | 5 | 27 | AsyncIO, GIL, Metaclasses, Memory Management |
| **Total** | **44** | **383** | |

---

## 🛠 Tech Stack & Architecture

### Frontend
- **Framework**: Angular 17 (Standalone Components)
- **State Management**: **Angular Signals** (`signal`, `computed`, `effect`)
- **Styling**: Vanilla SCSS with **CSS Custom Properties** (Variables) for theming.
- **Persistence**: `localStorage` (Synchronized via `TrackerService`)

### Architecture
The project follows a **Service-with-Signals** pattern:
- **`TrackerService`**: The single source of truth. It manages the global state of all topics and problems.
- **`ThemeService`**: Manages user preference for Dark/Light mode, persisting the choice and applying the `data-theme` attribute to the document.
- **Reactive Flow**: Changes in `TrackerService` signals automatically propagate to the `computed` stats in the dashboards.

---

## 📂 Project Structure Reference

```text
src/app/
├── components/
│   ├── category-dashboard/   # Entry point: Multi-domain progress overview
│   ├── stats-dashboard/      # Category detail: Progress rings & Topic grid
│   ├── problem-list/         # Implementation: Filters, Search, and Problem table
│   └── header/               # Navigation, Theme toggle, and Global difficulty stats
├── data/                     # Content Definitions (TypeScript constants)
│   ├── dsa-problems.data.ts
│   ├── angular-problems.data.ts
│   └── ... (one per domain)
├── models/
│   └── dsa.models.ts         # Centralized Types (Topic, Problem, Status, Stats)
└── services/
    ├── tracker.service.ts    # Business Logic & State persistence
    └── theme.service.ts      # Theme management logic
```

---

## 📖 Detailed Usage Guide

### 1. Navigation Flow
The app uses a hierarchical exploration model:
1. **Level 1 (Global)**: `CategoryDashboard` shows progress across all 6 domains.
2. **Level 2 (Domain)**: `StatsDashboard` provides a visual breakdown of a specific category (e.g., DSA) including difficulty distribution (Easy/Med/Hard).
3. **Level 3 (Topic)**: `ProblemList` provides a filtered view of specific problems with notes management.

### 2. Status States
Each problem can be moved through a lifecycle:
- `○ Todo`: Initial state.
- `● In Progress`: Actively studying/solving.
- `✓ Done`: Completed and understood.
- `↩ Revisit`: Flagged for review (especially useful for spaced repetition).

### 3. Notes Management
Each problem includes a built-in markdown-friendly notes area. 
- **Auto-save**: Notes are saved to `localStorage` on every change.
- **Use Case**: Best for storing time/space complexity, edge cases, or code snippets for reference.

### 4. Data Persistence
Your data never leaves your browser. 
- **Storage**: JSON-serialized state in `localStorage`.
- **Reset**: The "Reset All" function clears the storage and reverts to the default data templates.

---

## 🧩 Data Schema (Reference)

If you wish to add custom problems, follow this `Problem` interface in `dsa.models.ts`:

```typescript
export interface Problem {
  id: string;          // Unique identifier
  title: string;       // Display name
  difficulty: 'Easy' | 'Medium' | 'Hard';
  leetcodeUrl: string; // Direct link
  status: 'todo' | 'in-progress' | 'done' | 'revisit';
  notes?: string;      // Optional user notes
  solvedAt?: string;   // Timestamp (ISO)
}
```

---

## 🚀 Roadmap & Future Enhancements

- [ ] **Export/Import**: Backup your progress as a `.json` file.
- [ ] **Analytics**: Graphs showing progress over time (solved problems per day).
- [ ] **Flashcards**: Active recall mode based on the "Revisit" status.
- [ ] **Search**: Global search to find specific problems across all categories.
- [ ] **Custom Items**: UI to add your own problems and topics.

---

## 💻 Development

```bash
# Install
npm install

# Run (Dev)
npm start

# Build (Prod)
npm run build
```
