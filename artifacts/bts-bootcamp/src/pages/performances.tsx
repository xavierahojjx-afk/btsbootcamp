import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { performances } from "@/data/performances";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, Video } from "lucide-react";

export default function Performances() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl mx-auto px-4 py-12 space-y-12"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Video className="h-10 w-10" />
          Iconic Performances
        </h1>
        <p className="text-lg text-muted-foreground">The stages that made history.</p>
      </div>

      <Tabs defaultValue="Award Shows" className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-3xl grid-cols-2 md:grid-cols-4 h-auto">
            {Object.keys(performances).map(cat => (
              <TabsTrigger key={cat} value={cat} className="py-3 px-4 text-sm md:text-xs lg:text-sm whitespace-normal h-full">
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {Object.entries(performances).map(([category, items]) => (
          <TabsContent key={category} value={category} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="h-full overflow-hidden hover:shadow-md transition-all border-border">
                    {item.youtubeId ? (
                      <iframe 
                        src={`https://www.youtube.com/embed/${item.youtubeId}`} 
                        className="w-full aspect-video rounded-t-xl" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen 
                      />
                    ) : (
                      <div className="aspect-video bg-secondary flex items-center justify-center relative rounded-t-xl">
                        <Play className="h-12 w-12 text-muted-foreground opacity-50" />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-xl">{item.title}</CardTitle>
                      </div>
                      <CardDescription className="text-base text-foreground leading-relaxed">
                        {item.why}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="flex justify-center pt-4">
        <Link href="/run-bts">
          <Button size="lg" variant="outline" className="gap-2 rounded-full px-8">
            Next: Run BTS <span aria-hidden>→</span>
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
