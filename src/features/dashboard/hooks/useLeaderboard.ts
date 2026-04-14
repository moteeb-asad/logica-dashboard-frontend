"use client";

import { useEffect, useState } from "react";

import { mockLeaderboard } from "../lib/mock-data";
import type { LeaderboardEntry } from "../types/dashboard";

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    setLeaderboard(mockLeaderboard);
  }, []);

  return { leaderboard };
}
