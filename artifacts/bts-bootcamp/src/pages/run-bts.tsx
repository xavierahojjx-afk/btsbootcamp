import { motion } from "framer-motion";
import { runBts } from "@/data/runbts";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tv, Trophy } from "lucide-react";

export default function RunBts() {
  const topWatched = runBts.filter(ep => ep.mostWatched).sort((a, b) => a.rank - b.rank);
  const others = runBts.filter(ep => !ep.mostWatched);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl mx-auto px-4 py-12 space-y-16"
    >
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary flex items-center justify-center gap-3">
          <Tv className="h-10 w-10" />
          Run BTS
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground bg-secondary/30 p-6 rounded-2xl">
          Run BTS (달려라 방탄) is BTS's variety show where the members complete wild missions, games, and challenges together. It's beloved because it shows their genuine friendships and humor with zero filters. Over 150 episodes available.
        </p>
      </section>

      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center flex items-center justify-center gap-3">
          <Trophy className="h-8 w-8 text-yellow-500" />
          Top 5 Most Watched
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {topWatched.map((ep, idx) => (
            <motion.div
              key={ep.ep}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={idx === 0 ? "lg:col-span-2" : ""}
            >
              <Card className={`h-full border border-border shadow-sm hover:shadow-md transition-all ${idx === 0 ? 'border-primary/50 bg-primary/5' : ''}`}>
                {ep.youtubeId && (
                  <iframe 
                    src={`https://www.youtube.com/embed/${ep.youtubeId}`} 
                    className="w-full aspect-video rounded-t-xl" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen 
                  />
                )}
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge 
                        variant="default"
                        className={`text-sm py-1 px-3 ${
                          ep.rank === 1 ? 'bg-yellow-500 hover:bg-yellow-600' :
                          ep.rank === 2 ? 'bg-gray-400 hover:bg-gray-500' :
                          ep.rank === 3 ? 'bg-amber-700 hover:bg-amber-800' : ''
                        }`}
                      >
                        #{ep.rank}
                      </Badge>
                      <Badge variant="outline" className="text-primary border-primary/30">Ep. {ep.ep}</Badge>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">{ep.year}</span>
                  </div>
                  <CardTitle className={`${idx === 0 ? 'text-2xl' : 'text-xl'}`}>{ep.title}</CardTitle>
                  <CardDescription className="text-base text-foreground mt-2 leading-relaxed">
                    {ep.why}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="space-y-6 pt-8 border-t">
        <h2 className="text-2xl font-bold text-center">More Episodes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {others.map((ep, idx) => (
            <motion.div
              key={ep.ep}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full hover:border-primary/50 transition-all bg-card/50">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">Ep. {ep.ep}</Badge>
                    <span className="text-sm font-medium text-muted-foreground">{ep.year}</span>
                  </div>
                  <CardTitle className="text-lg">{ep.title}</CardTitle>
                  <CardDescription className="text-sm text-foreground mt-2">{ep.why}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
