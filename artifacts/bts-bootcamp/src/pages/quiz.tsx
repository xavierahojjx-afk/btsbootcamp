import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { beginnerQuestions, intermediateQuestions, advancedQuestions, QuizQuestionData } from "@/data/quiz";
import { QuizQuestion } from "@/components/QuizQuestion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLeaderboard, LeaderboardEntry } from "@/hooks/useLeaderboard";
import { useUpsertLeaderboardEntry } from "@workspace/api-client-react";
import { Trophy, ArrowRight, Lock, Unlock, Medal } from "lucide-react";
import Confetti from "react-confetti";

type Level = "Beginner" | "Intermediate" | "Advanced";
type Phase = "LevelSelect" | "UsernameEntry" | "Quiz" | "Results";

export default function Quiz() {
  const [, setLocation] = useLocation();
  const { saveEntry } = useLeaderboard();
  const upsertMutation = useUpsertLeaderboardEntry();
  const startTimeRef = useRef<number>(0);

  const [scores, setScores] = useState<{ beginner: number | null, intermediate: number | null, advanced: number | null }>({
    beginner: null,
    intermediate: null,
    advanced: null
  });

  const [phase, setPhase] = useState<Phase>("LevelSelect");
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [username, setUsername] = useState("");
  const [questions, setQuestions] = useState<QuizQuestionData[]>([]);
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const savedScores = localStorage.getItem("bts_quiz_scores");
    if (savedScores) {
      try {
        setScores(JSON.parse(savedScores));
      } catch (e) {}
    }
    const savedUsername = localStorage.getItem("bts_quiz_username");
    if (savedUsername) {
      setUsername(savedUsername);
    }
  }, []);

  const isIntermediateUnlocked = (scores.beginner ?? 0) >= 8;
  const isAdvancedUnlocked = (scores.intermediate ?? 0) >= 8;

  const handleSelectLevel = (level: Level) => {
    setSelectedLevel(level);
    if (level === "Beginner") setQuestions(beginnerQuestions);
    else if (level === "Intermediate") setQuestions(intermediateQuestions);
    else if (level === "Advanced") setQuestions(advancedQuestions);
    setPhase("UsernameEntry");
  };

  const startQuiz = () => {
    if (username.trim()) {
      localStorage.setItem("bts_quiz_username", username.trim());
    }
    setCurrentIdx(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsRevealed(false);
    startTimeRef.current = Date.now();
    setPhase("Quiz");
  };

  const handleSelectAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setIsRevealed(true);
    if (answer === questions[currentIdx].a) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedAnswer(null);
      setIsRevealed(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const elapsedMs = Date.now() - startTimeRef.current;
    const levelKey = selectedLevel!.toLowerCase() as "beginner" | "intermediate" | "advanced";

    const newScores = { ...scores };
    if (selectedLevel === "Beginner") newScores.beginner = Math.max(score, scores.beginner || 0);
    else if (selectedLevel === "Intermediate") newScores.intermediate = Math.max(score, scores.intermediate || 0);
    else if (selectedLevel === "Advanced") newScores.advanced = Math.max(score, scores.advanced || 0);

    setScores(newScores);
    localStorage.setItem("bts_quiz_scores", JSON.stringify(newScores));

    if (username.trim()) {
      // Read existing leaderboard entry to preserve times from other levels
      let existingTimes = { beginner: 0, intermediate: 0, advanced: 0 };
      try {
        const stored = localStorage.getItem("bts_leaderboard_v2");
        if (stored) {
          const entries: LeaderboardEntry[] = JSON.parse(stored);
          const existing = entries.find(e => e.username === username.trim());
          if (existing) existingTimes = { ...existing.times };
        }
      } catch (e) {}

      // Only update time for current level if the score improved
      const prevScore = scores[levelKey] || 0;
      const times = {
        ...existingTimes,
        [levelKey]: score >= prevScore ? elapsedMs : existingTimes[levelKey],
      };

      const totalScore =
        (newScores.beginner || 0) +
        (newScores.intermediate || 0) +
        (newScores.advanced || 0);
      const totalTime = times.beginner + times.intermediate + times.advanced;

      saveEntry({
        username: username.trim(),
        scores: {
          beginner: newScores.beginner || 0,
          intermediate: newScores.intermediate || 0,
          advanced: newScores.advanced || 0,
        },
        times,
        totalScore,
        totalTime,
        updatedAt: new Date().toISOString(),
      });

      upsertMutation.mutate({
        data: {
          username: username.trim(),
          scoreBeginner: newScores.beginner || 0,
          scoreIntermediate: newScores.intermediate || 0,
          scoreAdvanced: newScores.advanced || 0,
          timeBeginner: times.beginner,
          timeIntermediate: times.intermediate,
          timeAdvanced: times.advanced,
          totalScore,
          totalTime,
        },
      });
    }

    setPhase("Results");
  };

  if (phase === "LevelSelect") {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-12 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-primary">Test Your Knowledge</h1>
          <p className="text-lg text-muted-foreground">Prove you are ready for the concert.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          <Card className="hover:border-primary transition-colors cursor-pointer" onClick={() => handleSelectLevel("Beginner")}>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 w-fit">
                <Unlock className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Beginner</CardTitle>
              <CardDescription className="pt-2">Start here if you're new to BTS. Cover the basics!</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              {scores.beginner !== null && (
                <p className="text-sm font-medium text-primary">Best Score: {scores.beginner}/10</p>
              )}
            </CardContent>
          </Card>

          <Card className={`transition-colors ${isIntermediateUnlocked ? 'hover:border-primary cursor-pointer' : 'opacity-70 bg-secondary/50'}`}
                onClick={() => isIntermediateUnlocked && handleSelectLevel("Intermediate")}>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 w-fit">
                {isIntermediateUnlocked ? <Unlock className="h-8 w-8 text-primary" /> : <Lock className="h-8 w-8 text-muted-foreground" />}
              </div>
              <CardTitle>Intermediate</CardTitle>
              <CardDescription className="pt-2">Unlock by scoring 8+ on Beginner. For those who know the basics.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              {scores.intermediate !== null && (
                <p className="text-sm font-medium text-primary">Best Score: {scores.intermediate}/10</p>
              )}
            </CardContent>
          </Card>

          <Card className={`transition-colors ${isAdvancedUnlocked ? 'hover:border-primary cursor-pointer' : 'opacity-70 bg-secondary/50'}`}
                onClick={() => isAdvancedUnlocked && handleSelectLevel("Advanced")}>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 w-fit">
                {isAdvancedUnlocked ? <Trophy className="h-8 w-8 text-primary" /> : <Lock className="h-8 w-8 text-muted-foreground" />}
              </div>
              <CardTitle>Advanced</CardTitle>
              <CardDescription className="pt-2">Unlock by scoring 8+ on Intermediate. For true ARMY only.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              {scores.advanced !== null && (
                <p className="text-sm font-medium text-primary">Best Score: {scores.advanced}/10</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center pt-4">
          <Button variant="outline" className="gap-2" onClick={() => setLocation("/leaderboard")}>
            <Trophy className="h-4 w-4" /> View Leaderboard
          </Button>
        </div>
      </div>
    );
  }

  if (phase === "UsernameEntry") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-2xl">Before we begin...</CardTitle>
              <CardDescription className="text-center text-base">What should we call you on the leaderboard?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. Namjooning94"
                  className="text-lg py-6"
                  onKeyDown={(e) => e.key === "Enter" && username.trim() && startQuiz()}
                />
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="w-full py-6 text-lg" onClick={() => setPhase("LevelSelect")}>Back</Button>
                <Button className="w-full py-6 text-lg" onClick={startQuiz} disabled={!username.trim()}>Start Quiz</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (phase === "Results") {
    const passed = score >= 8;
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4 relative">
        {passed && <Confetti recycle={false} numberOfPieces={500} />}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg z-10">
          <Card className="text-center p-8 border-primary/20 shadow-xl bg-background/95 backdrop-blur">
            <Medal className={`h-20 w-20 mx-auto mb-6 ${passed ? 'text-primary' : 'text-muted-foreground'}`} />
            <h2 className="text-5xl font-black mb-2">{score} / 10</h2>

            {passed ? (
              <>
                <h3 className="text-2xl font-bold text-primary mb-4">Unlocked!</h3>
                <p className="text-muted-foreground mb-8 text-lg">Amazing job! You crushed the {selectedLevel} tier.</p>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-4">Good try!</h3>
                <p className="text-muted-foreground mb-8 text-lg">You need 8/10 to unlock the next tier. Keep studying!</p>
              </>
            )}

            <div className="flex flex-col gap-3">
              {passed && selectedLevel === "Beginner" && (
                <Button size="lg" className="w-full text-lg py-6" onClick={() => handleSelectLevel("Intermediate")}>Try Intermediate</Button>
              )}
              {passed && selectedLevel === "Intermediate" && (
                <Button size="lg" className="w-full text-lg py-6" onClick={() => handleSelectLevel("Advanced")}>Try Advanced</Button>
              )}
              {!passed && (
                <Button size="lg" className="w-full text-lg py-6" onClick={startQuiz}>Try Again</Button>
              )}

              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="w-full" onClick={() => setPhase("LevelSelect")}>Change Level</Button>
                <Button variant="secondary" className="w-full gap-1" onClick={() => setLocation("/leaderboard")}>
                  <Trophy className="h-4 w-4" /> Leaderboard
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Quiz Phase
  const question = questions[currentIdx];
  return (
    <div className="container max-w-3xl mx-auto px-4 py-12 space-y-8">
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-muted-foreground">
          <span>Question {currentIdx + 1} of {questions.length}</span>
          <span className="font-bold text-primary">{selectedLevel} Level</span>
          <span>Score: {score}</span>
        </div>
        <Progress value={((currentIdx) / questions.length) * 100} className="h-2" />
      </div>

      <Card className="border-primary/20 shadow-lg min-h-[400px]">
        <CardContent className="p-8">
          <AnimatePresence mode="wait">
            <QuizQuestion
              key={currentIdx}
              question={question.q}
              options={question.options}
              selectedAnswer={selectedAnswer}
              onSelect={handleSelectAnswer}
              isRevealed={isRevealed}
              correctAnswer={question.a}
            />
          </AnimatePresence>

          {isRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 flex justify-end"
            >
              <Button size="lg" onClick={handleNext}>
                {currentIdx === questions.length - 1 ? "See Results" : "Next Question"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
