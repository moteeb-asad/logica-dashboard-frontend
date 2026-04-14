import {
  CreateNotePayload,
  LeaderboardEntry,
  Note,
  Project,
  User,
} from "../types/dashboard";

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Request failed: ${path}`);
  }
  return response.json() as Promise<T>;
}

export function getUser() {
  return getJson<User>("/user");
}

export function getProjects() {
  return getJson<Project[]>("/projects");
}

export function getLeaderboard() {
  return getJson<LeaderboardEntry[]>("/leaderboard");
}

export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const response = await fetch("/notes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Unable to create note");
  }

  return response.json() as Promise<Note>;
}
