import { useState, useEffect } from 'react';
import { User } from './useUser';

const initialLeaderboard: User[] = [
  { email: "1@test.com", username: "StanfordARMY", level: "Advanced", preCourseScore: 10, postCourseScore: null, completedModules: ["bts","albums","performances","run-bts","top-songs","fun-facts"], badges: ["Concert Ready"], joinedAt: new Date().toISOString() },
  { email: "2@test.com", username: "PurpleHeart_GSB", level: "Intermediate", preCourseScore: 7, postCourseScore: null, completedModules: ["bts","albums","top-songs"], badges: ["Almost ARMY"], joinedAt: new Date().toISOString() },
  { email: "3@test.com", username: "ButterflyFan", level: "Intermediate", preCourseScore: 6, postCourseScore: null, completedModules: ["bts","top-songs"], badges: ["Almost ARMY"], joinedAt: new Date().toISOString() },
  { email: "4@test.com", username: "DynamiteVibes", level: "Advanced", preCourseScore: 9, postCourseScore: null, completedModules: ["bts","albums","performances","fun-facts"], badges: ["Concert Ready"], joinedAt: new Date().toISOString() },
  { email: "5@test.com", username: "SpringDayDreamer", level: "Beginner", preCourseScore: 4, postCourseScore: null, completedModules: ["bts"], badges: ["BTS Baby"], joinedAt: new Date().toISOString() },
  { email: "6@test.com", username: "ARMYinTraining", level: "Beginner", preCourseScore: 3, postCourseScore: null, completedModules: [], badges: ["BTS Baby"], joinedAt: new Date().toISOString() },
  { email: "7@test.com", username: "Taehyung_fan_99", level: "Intermediate", preCourseScore: 8, postCourseScore: null, completedModules: ["bts","albums","run-bts","fun-facts"], badges: ["Almost ARMY"], joinedAt: new Date().toISOString() },
  { email: "8@test.com", username: "JungkookStan2024", level: "Advanced", preCourseScore: 10, postCourseScore: null, completedModules: ["bts","albums","performances","run-bts","top-songs","fun-facts"], badges: ["Concert Ready"], joinedAt: new Date().toISOString() }
];

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<User[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('bts_leaderboard');
    if (stored) {
      try {
        setLeaderboard(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse leaderboard");
      }
    } else {
      setLeaderboard(initialLeaderboard);
      localStorage.setItem('bts_leaderboard', JSON.stringify(initialLeaderboard));
    }
  }, []);

  const updateLeaderboard = (user: User) => {
    setLeaderboard((prev) => {
      const filtered = prev.filter(u => u.username !== user.username);
      const updated = [...filtered, user];
      localStorage.setItem('bts_leaderboard', JSON.stringify(updated));
      return updated;
    });
  };

  return { leaderboard, updateLeaderboard };
}