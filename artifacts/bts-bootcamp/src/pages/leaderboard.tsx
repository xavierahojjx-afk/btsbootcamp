import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useGetLeaderboard } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Medal, Award, Clock, ArrowLeft, Loader2 } from "lucide-react";

function formatTime(ms: number): string {
  if (ms === 0) return "—";
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function ScoreCell({ score }: { score: number }) {
  if (score === 0) return <span className="text-muted-foreground/40">—</span>;
  return (
    <span className={score >= 8 ? "text-primary font-bold" : "font-medium"}>
      {score}/10
    </span>
  );
}

export default function Leaderboard() {
  const { data: entries = [], isLoading, isError } = useGetLeaderboard();
  const [currentUsername, setCurrentUsername] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("bts_quiz_username");
    if (stored) setCurrentUsername(stored);
  }, []);

  const sorted = [...entries].sort((a, b) => {
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    if (a.totalTime > 0 && b.totalTime > 0) return a.totalTime - b.totalTime;
    if (a.totalTime > 0) return -1;
    if (b.totalTime > 0) return 1;
    return 0;
  });

  const getRankIcon = (index: number) => {
    if (index === 0) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (index === 1) return <Medal className="h-5 w-5 text-slate-400" />;
    if (index === 2) return <Award className="h-5 w-5 text-amber-700" />;
    return <span className="font-bold text-muted-foreground text-sm w-5 text-center inline-block">{index + 1}</span>;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl mx-auto px-4 py-12 space-y-8"
    >
      <div className="flex items-center justify-between">
        <Link href="/quiz">
          <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to Quiz
          </Button>
        </Link>
      </div>

      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Trophy className="h-9 w-9" />
          Stanford ARMY Leaderboard
        </h1>
        <p className="text-muted-foreground">Ranked by total correct answers out of 30. Ties broken by fastest combined time.</p>
      </div>

      {isLoading && (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {isError && (
        <Card className="p-10 text-center space-y-3 border-dashed text-muted-foreground">
          <p>Couldn't load the leaderboard right now. Try refreshing the page.</p>
        </Card>
      )}

      {!isLoading && !isError && sorted.length === 0 && (
        <Card className="p-16 text-center space-y-4 border-dashed">
          <Trophy className="h-12 w-12 mx-auto text-muted-foreground/40" />
          <p className="text-lg font-medium text-muted-foreground">No scores yet.</p>
          <p className="text-sm text-muted-foreground">Be the first to take the quiz and claim the top spot!</p>
          <Link href="/quiz">
            <Button className="mt-4">Take the Quiz</Button>
          </Link>
        </Card>
      )}

      {!isLoading && !isError && sorted.length > 0 && (
        <Card className="overflow-hidden border-primary/20 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/50 text-muted-foreground text-xs uppercase font-semibold tracking-wider">
                <tr>
                  <th className="px-5 py-4">Rank</th>
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4 text-center">Beginner</th>
                  <th className="px-5 py-4 text-center">Intermediate</th>
                  <th className="px-5 py-4 text-center">Advanced</th>
                  <th className="px-5 py-4 text-center">Total</th>
                  <th className="px-5 py-4 text-center">
                    <span className="flex items-center justify-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> Time
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sorted.map((entry, idx) => {
                  const isMe = currentUsername === entry.username;
                  return (
                    <tr
                      key={entry.username}
                      className={`transition-colors ${isMe ? "bg-primary/5 hover:bg-primary/10" : "hover:bg-secondary/20"}`}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center">{getRankIcon(idx)}</div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`font-semibold ${isMe ? "text-primary" : ""}`}>
                          {entry.username}
                          {isMe && (
                            <Badge variant="outline" className="ml-2 text-xs bg-background">You</Badge>
                          )}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center font-mono">
                        <ScoreCell score={entry.scoreBeginner} />
                      </td>
                      <td className="px-5 py-4 text-center font-mono">
                        <ScoreCell score={entry.scoreIntermediate} />
                      </td>
                      <td className="px-5 py-4 text-center font-mono">
                        <ScoreCell score={entry.scoreAdvanced} />
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className="font-black text-lg text-primary font-mono">
                          {entry.totalScore}
                          <span className="text-xs font-normal text-muted-foreground">/30</span>
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center font-mono text-xs text-muted-foreground">
                        {formatTime(entry.totalTime)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Scores are shared across all players. Take all 3 levels to maximise your total!
      </p>
    </motion.div>
  );
}
