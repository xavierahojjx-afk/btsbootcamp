import { useState, useEffect } from 'react';

export interface LeaderboardEntry {
  username: string;
  scores: {
    beginner: number;
    intermediate: number;
    advanced: number;
  };
  times: {
    beginner: number;
    intermediate: number;
    advanced: number;
  };
  totalScore: number;
  totalTime: number;
  updatedAt: string;
}

const STORAGE_KEY = 'bts_leaderboard_v2';

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setLeaderboard(JSON.parse(stored));
      } catch (e) {}
    }
  }, []);

  const saveEntry = (entry: LeaderboardEntry) => {
    setLeaderboard(prev => {
      const updated = prev.filter(e => e.username !== entry.username).concat(entry);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return { leaderboard, saveEntry };
}
