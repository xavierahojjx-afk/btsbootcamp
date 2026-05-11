import { useState, useEffect } from 'react';

export type UserLevel = "Beginner" | "Intermediate" | "Advanced";

export interface User {
  email: string;
  username: string;
  level: UserLevel;
  preCourseScore: number | null;
  postCourseScore: number | null;
  completedModules: string[];
  badges: string[];
  joinedAt: string;
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('bts_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse user from local storage");
      }
    }
  }, []);

  const saveUser = (newUser: User) => {
    localStorage.setItem('bts_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const updateModuleCompletion = (slug: string) => {
    if (!user) return;
    const completedModules = user.completedModules.includes(slug) 
      ? user.completedModules 
      : [...user.completedModules, slug];
    
    let level = user.level;
    const badges = [...user.badges];
    
    const totalModules = 6;
    if (completedModules.length >= 3 && level === "Beginner") {
      level = "Intermediate";
      if (!badges.includes("Almost ARMY")) badges.push("Almost ARMY");
    }
    if (completedModules.length >= totalModules && level === "Intermediate") {
      level = "Advanced";
      if (!badges.includes("Concert Ready")) badges.push("Concert Ready");
    }

    saveUser({ ...user, completedModules, level, badges });
  };

  const logout = () => {
    localStorage.removeItem('bts_user');
    setUser(null);
  };

  return { user, saveUser, updateModuleCompletion, logout };
}