import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { albums } from "@/data/albums";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUser } from "@/hooks/useUser";
import { CheckCircle2, Disc } from "lucide-react";

export default function Albums() {
  const [, setLocation] = useLocation();
  const { user, updateModuleCompletion } = useUser();
  const isCompleted = user?.completedModules.includes("albums");

  const handleComplete = () => {
    if (!user) {
      setLocation("/signup");
      return;
    }
    updateModuleCompletion("albums");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-4xl mx-auto px-4 py-12 space-y-12"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Disc className="h-10 w-10" />
          Discography
        </h1>
        <p className="text-lg text-muted-foreground">A timeline of their major eras, newest to oldest.</p>
      </div>

      <div className="relative border-l-2 border-primary/20 ml-4 md:ml-8 space-y-12 py-4">
        {albums.map((album, idx) => (
          <motion.div 
            key={album.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-background border-4 border-primary" />
            
            <div className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="text-sm font-bold text-primary mb-1">{album.year}</div>
                  <h3 className="text-2xl font-bold">{album.title}</h3>
                </div>
                <Badge variant="secondary" className="w-fit text-sm whitespace-nowrap">{album.themes}</Badge>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Key Tracks</h4>
                  <div className="flex flex-wrap gap-2">
                    {album.keyTracks.map(track => (
                      <Badge key={track} variant="outline" className="bg-background">{track}</Badge>
                    ))}
                  </div>
                </div>
                
                <div className="bg-secondary/20 p-4 rounded-xl">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Why It Matters</h4>
                  <p className="text-foreground">{album.whyItMatters}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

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