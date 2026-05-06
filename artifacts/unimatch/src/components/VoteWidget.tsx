import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VoteWidgetProps {
  schoolAId: string;
  schoolAName: string;
  schoolAColor: string;
  schoolBId: string;
  schoolBName: string;
  schoolBColor: string;
  initialVotesA: number;
  initialVotesB: number;
}

export default function VoteWidget({
  schoolAId,
  schoolAName,
  schoolAColor,
  schoolBId,
  schoolBName,
  schoolBColor,
  initialVotesA,
  initialVotesB
}: VoteWidgetProps) {
  const [voted, setVoted] = useState<string | null>(null);
  const [votesA, setVotesA] = useState(initialVotesA);
  const [votesB, setVotesB] = useState(initialVotesB);

  const total = votesA + votesB;
  const pctA = total > 0 ? Math.round((votesA / total) * 100) : 50;
  const pctB = total > 0 ? Math.round((votesB / total) * 100) : 50;

  const handleVote = (schoolId: string) => {
    if (voted) return;
    setVoted(schoolId);
    if (schoolId === schoolAId) {
      setVotesA(v => v + 1);
    } else {
      setVotesB(v => v + 1);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold tracking-tight">Who wins?</h3>
        <p className="text-muted-foreground text-sm mt-1">Cast your vote to see live community preferences.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <Button
          onClick={() => handleVote(schoolAId)}
          disabled={!!voted}
          className="flex-1 h-16 relative overflow-hidden group border border-white/10"
          style={{ 
            backgroundColor: voted === schoolAId ? schoolAColor : "rgba(255,255,255,0.03)"
          }}
        >
          {voted === schoolAId && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              className="absolute inset-0 bg-white/20"
            />
          )}
          <span className="relative z-10 flex items-center justify-center gap-2 text-lg font-semibold w-full">
            {voted === schoolAId && <Check className="w-5 h-5" />}
            Choose {schoolAName}
          </span>
        </Button>
        <Button
          onClick={() => handleVote(schoolBId)}
          disabled={!!voted}
          className="flex-1 h-16 relative overflow-hidden group border border-white/10"
          style={{ 
            backgroundColor: voted === schoolBId ? schoolBColor : "rgba(255,255,255,0.03)"
          }}
        >
          {voted === schoolBId && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              className="absolute inset-0 bg-white/20"
            />
          )}
          <span className="relative z-10 flex items-center justify-center gap-2 text-lg font-semibold w-full">
            {voted === schoolBId && <Check className="w-5 h-5" />}
            Choose {schoolBName}
          </span>
        </Button>
      </div>

      {voted && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="flex justify-between text-sm font-mono font-medium">
            <span style={{ color: schoolAColor }}>{pctA}%</span>
            <span className="text-muted-foreground text-xs">{total.toLocaleString()} votes</span>
            <span style={{ color: schoolBColor }}>{pctB}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden flex">
            <motion.div 
              className="h-full"
              style={{ backgroundColor: schoolAColor }}
              initial={{ width: "50%" }}
              animate={{ width: `${pctA}%` }}
              transition={{ type: "spring", bounce: 0, duration: 1 }}
            />
            <motion.div 
              className="h-full"
              style={{ backgroundColor: schoolBColor }}
              initial={{ width: "50%" }}
              animate={{ width: `${pctB}%` }}
              transition={{ type: "spring", bounce: 0, duration: 1 }}
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
