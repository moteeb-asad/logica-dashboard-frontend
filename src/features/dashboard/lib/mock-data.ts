import { LeaderboardEntry, Note, Project, User } from "../types/dashboard";

export const mockUser: User = {
  id: "u-1",
  name: "Dr. Luca",
  greeting: "Hello",
  avatarUrl: "/window.svg",
  points: 345,
  xp: 500,
  xpTarget: 800,
};

export const mockProjects: Project[] = [
  {
    id: "p-1",
    title: "Admin logica test 1",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
    updatedAt: "2026-04-14T08:20:00.000Z",
  },
  {
    id: "p-2",
    title: "Admin logica test 2",
    description:
      "Lorem Ipsum has been the industry standard dummy text ever since the 1500s.",
    updatedAt: "2026-04-14T07:12:00.000Z",
  },
  {
    id: "p-3",
    title: "Admin logica test 3",
    description: "Standard dummy text ever since the 1500s.",
    updatedAt: "2026-04-14T06:40:00.000Z",
  },
  {
    id: "p-4",
    title: "Admin logica test 4",
    description: "Lorem ipsum is simply dummy text.",
    updatedAt: "2026-04-14T05:10:00.000Z",
  },
  {
    id: "p-5",
    title: "Admin logica test 5",
    description: "This card is now accessible by scrolling down.",
    updatedAt: "2026-04-13T22:35:00.000Z",
  },
  {
    id: "p-6",
    title: "Admin logica test 6",
    description: "Keep scrolling to see more content.",
    updatedAt: "2026-04-13T21:10:00.000Z",
  },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { id: "l-1", name: "Giulia Verdini", score: 2980, avatarUrl: "/file.svg" },
  { id: "l-2", name: "Marco Bellini", score: 2721, avatarUrl: "/globe.svg" },
  { id: "l-3", name: "Chiara Rossi", score: 2579, avatarUrl: "/next.svg" },
  { id: "l-4", name: "Lorenzo Neri", score: 2489, avatarUrl: "/vercel.svg" },
];

export const notesStore: Note[] = [];
