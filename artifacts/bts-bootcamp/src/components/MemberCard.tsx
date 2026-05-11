import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User2, Music2, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

interface MemberCardProps {
  name: string;
  realName: string;
  role: string;
  personality: string;
  musicalStrengths: string;
  funFact: string;
  color: string;
  image?: string;
}

export function MemberCard({ name, realName, role, personality, musicalStrengths, funFact, color, image }: MemberCardProps) {
  return (
    <motion.div whileHover={{ y: -5 }}>
      <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
        <div className="h-48 w-full relative" style={{ backgroundColor: color, opacity: image ? 1 : 0.8 }}>
          {image && (
            <img 
              src={image} 
              alt={name} 
              className="w-full h-full object-cover object-top"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          )}
        </div>
        <CardContent className="p-6 relative">
          <div className="absolute -top-12 left-6 bg-background p-1 rounded-full border-2" style={{ borderColor: color }}>
            <div className="h-20 w-20 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-inner" style={{ backgroundColor: color }}>
              {name[0]}
            </div>
          </div>
          
          <div className="mt-10">
            <div className="flex items-baseline justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold" style={{ color }}>{name}</h3>
                <p className="text-sm text-muted-foreground">{realName}</p>
              </div>
              <Badge variant="outline" className="font-semibold">{role}</Badge>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <User2 className="h-4 w-4 text-muted-foreground" />
                  Personality
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground ml-6">{personality}</p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Music2 className="h-4 w-4 text-muted-foreground" />
                  Musical Strengths
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground ml-6">{musicalStrengths}</p>
              </div>

              <div className="space-y-1 bg-secondary/30 p-3 rounded-lg">
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <Lightbulb className="h-4 w-4" />
                  Fun Fact
                </div>
                <p className="text-sm leading-relaxed text-foreground ml-6">{funFact}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}