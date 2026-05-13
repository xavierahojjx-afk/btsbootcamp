import { motion } from "framer-motion";
import { runBts } from "@/data/runbts";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tv } from "lucide-react";

export default function RunBts() {
  const featured = runBts.filter(ep => ep.featured);
  const classics = runBts.filter(ep => !ep.featured);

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
        <h2 className="text-3xl font-bold text-center">Now on YouTube</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featured.map((ep, idx) => (
            <motion.div
              key={String(ep.ep)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={idx === 0 ? "lg:col-span-2" : ""}
            >
              <Card className={`h-full border border-border shadow-sm hover:shadow-md transition-all ${idx === 0 ? "border-primary/50 bg-primary/5" : ""}`}>
                <iframe
                  src={`https://www.youtube.com/embed/${ep.youtubeId}`}
                  className="w-full aspect-video rounded-t-xl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="outline" className="text-primary border-primary/30">{ep.ep}</Badge>
                  </div>
                  <CardTitle className={idx === 0 ? "text-2xl" : "text-xl"}>{ep.title}</CardTitle>
                  <CardDescription className="text-base text-foreground mt-2 leading-relaxed">{ep.why}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="space-y-6 pt-8 border-t">
        <h2 className="text-3xl font-bold text-center">Fan Favorites</h2>
        <p className="text-center text-muted-foreground">Classic episodes beloved by ARMY — available on Weverse.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classics.map((ep, idx) => (
            <motion.div
              key={String(ep.ep)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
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
