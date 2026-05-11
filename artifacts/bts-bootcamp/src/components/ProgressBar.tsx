import { Progress } from "@/components/ui/progress";
import { UserLevel } from "@/hooks/useUser";
import { motion } from "framer-motion";

interface ProgressBarProps {
  level: UserLevel;
}

export function ProgressBar({ level }: ProgressBarProps) {
  const getProgress = () => {
    if (level === "Advanced") return 100;
    if (level === "Intermediate") return 50;
    return 10;
  };

  const steps = ["Beginner", "Intermediate", "Advanced"];

  return (
    <div className="w-full space-y-4">
      <div className="flex justify-between text-sm font-medium text-muted-foreground">
        {steps.map((step, idx) => (
          <span 
            key={step} 
            className={level === step || (level === "Advanced" && idx < 2) || (level === "Intermediate" && idx === 0) ? "text-primary" : ""}
          >
            {step}
          </span>
        ))}
      </div>
      <div className="relative">
        <Progress value={0} className="h-3 w-full bg-secondary absolute top-0 left-0" />
        <motion.div 
          className="absolute top-0 left-0 h-3 bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${getProgress()}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}