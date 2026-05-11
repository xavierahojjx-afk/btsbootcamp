import { motion } from "framer-motion";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { useUser } from "@/hooks/useUser";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Trophy, Medal, Award } from "lucide-react";

export default function Leaderboard() {
  const { leaderboard } = useLeaderboard();
  const { user } = useUser();

  const levelValue = { "Advanced": 3, "Intermediate": 2, "Beginner": 1 };

  const sorted = [...leaderboard].sort((a, b) => {
    if (levelValue[a.level] !== levelValue[b.level]) {
      return levelValue[b.level] - levelValue[a.level];
    }
    const scoreA = Math.max(a.preCourseScore || 0, a.postCourseScore || 0);
    const scoreB = Math.max(b.preCourseScore || 0, b.postCourseScore || 0);
    if (scoreA !== scoreB) {
      return scoreB - scoreA;
    }
    return b.completedModules.length - a.completedModules.length;
  });

  const getRankIcon = (index: number) => {
    if (index === 0) return <Trophy className="h-6 w-6 text-yellow-500" />;
    if (index === 1) return <Medal className="h-6 w-6 text-gray-400" />;
    if (index === 2) return <Award className="h-6 w-6 text-amber-700" />;
    return <span className="font-bold text-muted-foreground w-6 text-center">{index + 1}</span>;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-4xl mx-auto px-4 py-12 space-y-8"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Trophy className="h-10 w-10" />
          Stanford ARMY Leaderboard
        </h1>
        <p className="text-lg text-muted-foreground">See how you stack up against your friends.</p>
      </div>

      <Card className="overflow-hidden border-primary/20 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-secondary/50 text-muted-foreground uppercase font-semibold">
              <tr>
                <th className="px-6 py-4 rounded-tl-lg">Rank</th>
                <th className="px-6 py-4">Username</th>
                <th className="px-6 py-4">Level</th>
                <th className="px-6 py-4 text-center">Top Score</th>
                <th className="px-6 py-4 text-center rounded-tr-lg">Modules Done</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {sorted.map((u, idx) => {
                const isMe = user?.username === u.username;
                const score = Math.max(u.preCourseScore || 0, u.postCourseScore || 0);
                
                return (
                  <tr 
                    key={u.username} 
                    className={`transition-colors hover:bg-secondary/20 ${isMe ? 'bg-primary/5 hover:bg-primary/10' : ''}`}
                  >
                    <td className="px-6 py-4 flex items-center justify-center">
                      {getRankIcon(idx)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${isMe ? 'text-primary' : ''}`}>
                        {u.username}
                        {isMe && <Badge variant="outline" className="ml-2 bg-background">You</Badge>}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="secondary" className={`${u.level === 'Advanced' ? 'bg-primary/20 text-primary' : ''}`}>
                        {u.level}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center font-mono font-bold text-lg">
                      {score > 0 ? score : '-'}
                    </td>
                    <td className="px-6 py-4 text-center font-mono">
                      {u.completedModules.length} / 6
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}