# Frontend Dashboard

A Next.js dashboard application featuring a learning platform interface with project management, leaderboards, and note-taking capabilities.

## Table of Contents

- [Component Structure](#component-structure)
- [State Management Approach](#state-management-approach)
- [API Integration](#api-integration)
- [Feature-Based Folder Structure](#feature-based-folder-structure)
- [Getting Started](#getting-started)

---

## Component Structure

The application follows a hierarchical component architecture:

```
app/
├── layout.tsx                    # Root layout with fonts, metadata
├── page.tsx                      # Root redirect to /dashboard
├── globals.css                   # Global styles + Tailwind
└── (main)/
    └── (with-header)/
        ├── layout.tsx            # Dashboard shell (Header + Sidebar + main)
        └── dashboard/
            └── page.tsx          # Dashboard page entry

src/
├── components/
│   ├── layout/
│   │   ├── header/Header.tsx     # Top navigation bar
│   │   └── sidebar/
│   │       ├── Sidebar.tsx       # Side navigation container
│   │       ├── SidebarNav.tsx    # Dynamic menu rendering
│   │       └── menu.config.ts    # Menu items configuration
│   └── ui/
│       └── ErrorBoundary.tsx     # Error boundary for graceful failures
│
└── features/
    └── dashboard/
        ├── components/
        │   ├── ProgressBar.tsx       # XP progress with animations
        │   ├── ProjectsList.tsx      # Scrollable project cards
        │   ├── LeaderboardPanel.tsx  # Ranked user list
        │   ├── EditorPanel.tsx       # Project details + notes form
        │   └── Skeletons.tsx         # Loading skeletons
        ├── context/
        │   └── DashboardContext.tsx  # State management provider
        ├── hooks/
        │   ├── useProjects.ts        # Projects data hook
        │   └── useLeaderboard.ts     # Leaderboard data hook
        ├── lib/
        │   ├── api.ts                # API functions
        │   └── mock-data.ts          # Mock data store
        ├── screen/
        │   └── MainScreen.tsx        # Main dashboard composition
        └── types/
            └── dashboard.ts          # TypeScript interfaces
```

### Component Hierarchy

```
RootLayout
└── WithHeaderLayout
    ├── Header
    ├── Sidebar
    │   └── SidebarNav
    └── MainScreen (wrapped in DashboardProvider)
        ├── ProgressBar
        ├── ProjectsList
        │   └── ProjectCard (memoized)
        ├── EditorPanel (conditional)
        │   └── NoteItem (memoized)
        └── LeaderboardPanel
            └── LeaderboardEntryCard (memoized)
```

---

## State Management Approach

### Context API with useReducer

The application uses React Context API combined with `useReducer` for predictable state management. This approach was chosen over external libraries (Redux, Zustand) because:

1. The state is feature-scoped (dashboard only)
2. No need for middleware or dev tools
3. Built-in React solution with zero bundle size overhead

### State Shape

```typescript
interface DashboardState {
  user: User | null;
  selectedProject: Project | null;
  notes: Note[];
  isSubmittingNote: boolean;
}
```

### Actions

```typescript
type DashboardAction =
  | { type: "SET_USER"; payload: User }
  | { type: "SELECT_PROJECT"; payload: Project | null }
  | { type: "ADD_NOTE"; payload: Note }
  | { type: "SET_NOTES"; payload: Note[] }
  | { type: "SET_SUBMITTING"; payload: boolean };
```

### Selector Hooks

To prevent unnecessary re-renders, the context exposes specialized selector hooks:

```typescript
// Only subscribes to selectedProject changes
const { selectedProject, selectProject } = useSelectedProject();

// Only subscribes to user data
const { user } = useUser();

// Only subscribes to notes for a specific project
const { notes, addNote, isSubmittingNote } = useNotes(projectId);
```

### Provider Placement

The `DashboardProvider` wraps only the `MainScreen` component, not the entire app. This ensures:

- State is isolated to where it's needed
- Components outside dashboard don't re-render on dashboard state changes
- Clean unmounting clears state when navigating away

---

## API Integration

### Mock API Layer

The application uses a mock API layer that mirrors real API patterns:

```
src/features/dashboard/lib/
├── api.ts          # API functions (fetch wrappers)
└── mock-data.ts    # In-memory data store
```

### Endpoints

| Endpoint       | Method | Description               |
| -------------- | ------ | ------------------------- |
| `/user`        | GET    | Fetch current user data   |
| `/projects`    | GET    | Fetch all projects        |
| `/leaderboard` | GET    | Fetch leaderboard entries |
| `/notes`       | POST   | Create a new note         |

### API Functions

```typescript
// api.ts
export function getUser(): Promise<User>;
export function getProjects(): Promise<Project[]>;
export function getLeaderboard(): Promise<LeaderboardEntry[]>;
export function createNote(payload: CreateNotePayload): Promise<Note>;
```

### Data Hooks Pattern

Each data type has a dedicated hook that:

1. Manages loading state internally
2. Fetches data on mount
3. Returns typed data

```typescript
// Usage
const { projects } = useProjects();
const { leaderboard } = useLeaderboard();
```

### Note Submission Flow

```
User types note -> handleSubmit() -> addNote(projectId, content)
                                          |
                                          v
                                    SET_SUBMITTING(true)
                                          |
                                          v
                                    Simulate API delay
                                          |
                                          v
                                    Create Note object
                                          |
                                          v
                                    Push to notesStore
                                          |
                                          v
                                    ADD_NOTE dispatch
                                          |
                                          v
                                    SET_SUBMITTING(false)
```

---

## Feature-Based Folder Structure

### Why Feature-Based Over Type-Based?

Traditional type-based structure groups files by their type:

```
# Type-based (NOT used)
components/
  ProjectCard.tsx
  LeaderboardEntry.tsx
  EditorPanel.tsx
hooks/
  useProjects.ts
  useLeaderboard.ts
types/
  project.ts
  leaderboard.ts
```

Feature-based structure groups files by domain:

```
# Feature-based (USED)
features/
  dashboard/
    components/
    hooks/
    types/
    context/
```

### Benefits for Scalability

1. **Colocation**: All related code lives together. When working on the dashboard feature, everything needed is in one folder.

2. **Independent Teams**: Multiple developers can work on different features without merge conflicts. Team A works on `features/dashboard/`, Team B works on `features/settings/`.

3. **Easy Deletion**: Removing a feature means deleting one folder. No hunting across multiple directories.

4. **Clear Boundaries**: Features have explicit boundaries. Shared code goes in `src/components/` or `src/lib/`, feature-specific code stays in `features/`.

5. **Lazy Loading**: Each feature can be code-split independently:

   ```typescript
   const Dashboard = dynamic(
     () => import("@/features/dashboard/screen/MainScreen"),
   );
   const Settings = dynamic(
     () => import("@/features/settings/screen/SettingsScreen"),
   );
   ```

6. **Testing**: Feature tests are colocated with feature code:

   ```
   features/dashboard/
     __tests__/
       ProjectsList.test.tsx
       useProjects.test.ts
   ```

7. **Onboarding**: New developers understand scope immediately. "Work on dashboard" means go to `features/dashboard/`.

### Scaling Path

As the application grows:

```
features/
  dashboard/          # Current
  settings/           # User preferences
  courses/            # Course management
  simulator/          # Simulation feature
  notifications/      # Notification system
```

Each feature maintains the same internal structure:

```
feature-name/
  components/         # UI components
  hooks/              # Custom hooks
  context/            # Feature state (if needed)
  lib/                # Utilities, API calls
  types/              # TypeScript types
  screen/             # Page-level components
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Project runs on

```
http://localhost:3000
```

---

## Performance Optimizations

1. **Lazy Loading**: Heavy components loaded with `next/dynamic`
2. **Memoization**: Card components wrapped with `React.memo()`
3. **Optimized Rendering**: `useMemo` and `useCallback` for expensive computations
4. **Error Boundaries**: Isolated failures don't crash the entire app
5. **Loading Skeletons**: Visual feedback during lazy load

---

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Font Awesome (CDN)
