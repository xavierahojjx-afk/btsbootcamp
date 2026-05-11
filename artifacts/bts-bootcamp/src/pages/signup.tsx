import { useState } from "react";
import { useLocation } from "wouter";
import { useUser } from "@/hooks/useUser";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sparkles } from "lucide-react";

export default function Signup() {
  const [, setLocation] = useLocation();
  const { saveUser } = useUser();
  const { updateLeaderboard } = useLeaderboard();
  
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !username) return;

    const newUser = {
      email,
      username,
      level: "Beginner" as const,
      preCourseScore: null,
      postCourseScore: null,
      completedModules: [],
      badges: ["BTS Baby"],
      joinedAt: new Date().toISOString()
    };

    saveUser(newUser);
    updateLeaderboard(newUser);
    setShowDialog(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-[80vh] flex items-center justify-center p-4"
    >
      <Card className="w-full max-w-md shadow-xl border-primary/20">
        <CardHeader className="space-y-2 text-center pb-8">
          <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-black">Join the Bootcamp</CardTitle>
          <CardDescription className="text-base">
            Sign up to track your progress and climb the leaderboard!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="you@stanford.edu" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                className="bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="username">Funky Username</Label>
              <Input 
                id="username" 
                placeholder="e.g. DynamiteDancer99" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required 
                className="bg-secondary/50"
              />
              <p className="text-xs text-muted-foreground mt-1">This will be shown on the leaderboard.</p>
            </div>
            <Button type="submit" className="w-full" size="lg">
              Begin Journey
            </Button>
          </form>
        </CardContent>
      </Card>

      <Dialog open={showDialog} onOpenChange={(open) => !open && setLocation("/bts")}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Ready for a challenge?</DialogTitle>
            <DialogDescription className="text-base pt-2">
              Want to take the pre-course quiz? Find out if you're already ARMY-level or if you need to study up!
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2 mt-6">
            <Button variant="outline" className="w-full" onClick={() => setLocation("/bts")}>
              Skip for now
            </Button>
            <Button className="w-full" onClick={() => setLocation("/quiz?mode=pre")}>
              Take Pre-Quiz
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}