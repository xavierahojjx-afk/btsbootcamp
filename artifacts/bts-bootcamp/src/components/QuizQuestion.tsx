import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface QuizQuestionProps {
  question: string;
  options: string[];
  selectedAnswer: string | null;
  onSelect: (answer: string) => void;
  isRevealed: boolean;
  correctAnswer: string;
}

export function QuizQuestion({ question, options, selectedAnswer, onSelect, isRevealed, correctAnswer }: QuizQuestionProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <h3 className="text-2xl font-bold">{question}</h3>
      <div className="grid gap-3">
        {options.map((option) => {
          let variant: "default" | "outline" | "secondary" | "destructive" = "outline";
          let className = "justify-start h-auto py-4 px-6 text-left whitespace-normal";
          
          if (isRevealed) {
            if (option === correctAnswer) {
              className += " bg-primary/20 border-primary text-primary hover:bg-primary/20";
            } else if (option === selectedAnswer && option !== correctAnswer) {
              variant = "destructive";
              className += " bg-destructive/10";
            } else {
              className += " opacity-50";
            }
          } else if (selectedAnswer === option) {
            variant = "default";
          }

          return (
            <Button
              key={option}
              variant={variant}
              className={className}
              onClick={() => !isRevealed && onSelect(option)}
              disabled={isRevealed && option !== selectedAnswer && option !== correctAnswer}
            >
              {option}
            </Button>
          );
        })}
      </div>
    </motion.div>
  );
}