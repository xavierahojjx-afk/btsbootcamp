import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

interface ModuleCardProps {
  title: string;
  description: string;
  slug: string;
  isCompleted: boolean;
  icon: React.ReactNode;
}

export function ModuleCard({ title, description, slug, isCompleted, icon }: ModuleCardProps) {
  return (
    <Link href={`/${slug}`}>
      <motion.div
        whileHover={{ y: -5, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Card className={`h-full cursor-pointer transition-all hover:shadow-md ${isCompleted ? "border-primary/50 bg-primary/5" : "hover:border-primary/30"}`}>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-secondary rounded-lg text-primary">
                {icon}
              </div>
              {isCompleted && (
                <Badge variant="default" className="bg-primary text-primary-foreground flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  Done
                </Badge>
              )}
            </div>
            <CardTitle className="mt-4 text-xl">{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">{description}</CardDescription>
            <div className="mt-4 flex items-center text-sm font-medium text-primary">
              Explore <ChevronRight className="ml-1 h-4 w-4" />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  );
}