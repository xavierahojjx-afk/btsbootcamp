import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { funFacts } from "@/data/funfacts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Info } from "lucide-react";

export default function FunFacts() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl mx-auto px-4 py-12 space-y-12"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Info className="h-10 w-10" />
          Fun Facts & Lore
        </h1>
        <p className="text-lg text-muted-foreground">Everything you need to know to fit right in.</p>
      </div>

      <Tabs defaultValue="Members" className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="flex flex-wrap justify-center h-auto gap-2 bg-transparent">
            {Object.keys(funFacts).map(cat => (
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

        {Object.entries(funFacts).map(([category, items]) => (
          <TabsContent key={category} value={category} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((fact, idx) => (
                <motion.div
                  key={fact.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="h-full hover:shadow-md transition-all hover:border-primary/30 bg-card/50 backdrop-blur">
                    <CardHeader>
                      <CardTitle className="text-xl text-primary mb-2">{fact.title}</CardTitle>
                      <CardDescription className="text-base text-foreground leading-relaxed">
                        {fact.desc}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="flex justify-center pt-8">
        <Link href="/quiz">
          <Button size="lg" className="gap-2 rounded-full px-8">
            Next: Take the Quiz <span aria-hidden>→</span>
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}