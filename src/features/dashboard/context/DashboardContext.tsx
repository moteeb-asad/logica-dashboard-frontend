"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  ReactNode,
} from "react";

import { mockUser, notesStore } from "../lib/mock-data";
import type { Note, Project, User } from "../types/dashboard";

// State shape
interface DashboardState {
  user: User | null;
  selectedProject: Project | null;
  notes: Note[];
  isSubmittingNote: boolean;
}

// Actions
type DashboardAction =
  | { type: "SET_USER"; payload: User }
  | { type: "SELECT_PROJECT"; payload: Project | null }
  | { type: "ADD_NOTE"; payload: Note }
  | { type: "SET_NOTES"; payload: Note[] }
  | { type: "SET_SUBMITTING"; payload: boolean };

// Reducer
function dashboardReducer(
  state: DashboardState,
  action: DashboardAction,
): DashboardState {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };
    case "SELECT_PROJECT":
      return { ...state, selectedProject: action.payload };
    case "ADD_NOTE":
      return { ...state, notes: [...state.notes, action.payload] };
    case "SET_NOTES":
      return { ...state, notes: action.payload };
    case "SET_SUBMITTING":
      return { ...state, isSubmittingNote: action.payload };
    default:
      return state;
  }
}

// Initial state
const initialState: DashboardState = {
  user: null,
  selectedProject: null,
  notes: [],
  isSubmittingNote: false,
};

// Context value type
interface DashboardContextValue extends DashboardState {
  selectProject: (project: Project | null) => void;
  addNote: (projectId: string, content: string) => Promise<void>;
  getProjectNotes: (projectId: string) => Note[];
}

// Create context
const DashboardContext = createContext<DashboardContextValue | null>(null);

// Provider component
export function DashboardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  // Load user data on mount
  useEffect(() => {
    dispatch({ type: "SET_USER", payload: mockUser });
    dispatch({ type: "SET_NOTES", payload: notesStore });
  }, []);

  // Select project action
  const selectProject = useCallback((project: Project | null) => {
    dispatch({ type: "SELECT_PROJECT", payload: project });
  }, []);

  // Add note action (simulates API call)
  const addNote = useCallback(async (projectId: string, content: string) => {
    dispatch({ type: "SET_SUBMITTING", payload: true });

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newNote: Note = {
      id: crypto.randomUUID(),
      projectId,
      content,
      createdAt: new Date().toISOString(),
    };

    // Add to mock store
    notesStore.push(newNote);

    dispatch({ type: "ADD_NOTE", payload: newNote });
    dispatch({ type: "SET_SUBMITTING", payload: false });
  }, []);

  // Get notes for a specific project
  const getProjectNotes = useCallback(
    (projectId: string) => {
      return state.notes.filter((note) => note.projectId === projectId);
    },
    [state.notes],
  );

  // Memoize context value
  const value = useMemo<DashboardContextValue>(
    () => ({
      ...state,
      selectProject,
      addNote,
      getProjectNotes,
    }),
    [state, selectProject, addNote, getProjectNotes],
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

// Custom hook for consuming context
export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
}

// Selector hooks for optimized re-renders
export function useSelectedProject() {
  const { selectedProject, selectProject } = useDashboard();
  return { selectedProject, selectProject };
}

export function useUser() {
  const { user } = useDashboard();
  return { user };
}

export function useNotes(projectId?: string) {
  const { notes, addNote, isSubmittingNote, getProjectNotes } = useDashboard();
  const projectNotes = projectId ? getProjectNotes(projectId) : notes;
  return { notes: projectNotes, addNote, isSubmittingNote };
}
