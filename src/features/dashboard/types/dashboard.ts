export interface User {
  id: string;
  name: string;
  greeting: string;
  avatarUrl: string;
  points: number;
  xp: number;
  xpTarget: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  updatedAt: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  avatarUrl: string;
}

export interface Note {
  id: string;
  projectId: string;
  content: string;
  createdAt: string;
}

export interface CreateNotePayload {
  projectId: string;
  content: string;
}
