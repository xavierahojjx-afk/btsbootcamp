import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { runBts } from "@/data/runbts";
import { Tv } from "lucide-react";

export default function RunBts() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl mx-auto px-4 py-12 space-y-12"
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

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {runBts.map((ep, idx) => (
            <motion.div
              key={ep.youtubeId}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="flex flex-col gap-2"
            >
              <iframe
                src={`https://www.youtube.com/embed/${ep.youtubeId}`}
                className="w-full aspect-video rounded-xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <p className="text-sm font-semibold text-center">{ep.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="flex justify-center pt-4">
        <Link href="/fun-facts">
          <Button size="lg" variant="outline" className="gap-2 rounded-full px-8">
            Next: Fun Facts <span aria-hidden>→</span>
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
