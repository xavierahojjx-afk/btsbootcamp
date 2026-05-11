import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { songs } from "@/data/songs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUser } from "@/hooks/useUser";
import { CheckCircle2, Headphones, Clock, Sparkles } from "lucide-react";

export default function TopSongs() {
  const [, setLocation] = useLocation();
  const { user, updateModuleCompletion } = useUser();
  const isCompleted = user?.completedModules.includes("top-songs");

  const handleComplete = () => {
    if (!user) {
      setLocation("/signup");
      return;
    }
    updateModuleCompletion("top-songs");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl mx-auto px-4 py-12 space-y-12"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Headphones className="h-10 w-10" />
          Top Songs
        </h1>
        <p className="text-lg text-muted-foreground">Curated playlists for every mood.</p>
      </div>

      <Tabs defaultValue="Beginner-Friendly" className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="flex flex-wrap justify-center h-auto gap-2 bg-transparent">
            {Object.keys(songs).map(cat => (
              <TabsTrigger 
                key={cat} 
                value={cat} 
                className="py-2 px-6 rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border bg-card hover:bg-secondary/50 transition-colors"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {Object.entries(songs).map(([category, items]) => (
          <TabsContent key={category} value={category} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((song, idx) => (
                <motion.div
                  key={song.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="h-full hover:shadow-md transition-all hover:border-primary/30">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-primary border-primary/20">{song.mood}</Badge>
                        <span className="text-sm font-medium text-muted-foreground">{song.year}</span>
                      </div>
                      <CardTitle className="text-2xl">{song.title}</CardTitle>
                      <CardDescription className="text-sm font-medium">{song.album}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-base">{song.why}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/30 p-2 rounded-lg w-fit">
                        <Clock className="h-4 w-4" />
                        When to listen: <span className="font-medium text-foreground">{song.when}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="flex justify-center pt-8">
        <Button 
          size="lg" 
          variant={isCompleted ? "secondary" : "default"}
          onClick={handleComplete}
          disabled={isCompleted}
          className="text-lg px-8 py-6 rounded-full shadow-lg"
        >
          {isCompleted ? (
            <><CheckCircle2 className="mr-2 h-5 w-5 text-primary" /> Completed</>
          ) : (
            "Mark Complete"
          )}
        </Button>
      </div>
    </motion.div>
  );
}