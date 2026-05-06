import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { universities } from "@/data/universities";
import { TrendingUp, Award, DollarSign, Microscope, Users, ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type SortKey = "ranking" | "annualROI" | "careerOutcomes.medianSalary" | "scores.academics" | "research.prestige" | "studentSatisfaction" | "acceptanceRate";

const sortOptions: { key: SortKey; label: string; icon: React.ElementType }[] = [
  { key: "ranking", label: "Prestige", icon: Award },
  { key: "annualROI", label: "ROI", icon: TrendingUp },
  { key: "careerOutcomes.medianSalary", label: "Salary", icon: DollarSign },
  { key: "scores.academics", label: "Academics", icon: Award },
  { key: "research.prestige", label: "Research", icon: Microscope },
  { key: "studentSatisfaction", label: "Satisfaction", icon: Users },
  { key: "acceptanceRate", label: "Selectivity", icon: ArrowUpDown },
];

function getValue(uni: typeof universities[0], key: SortKey): number {
  if (key === "careerOutcomes.medianSalary") return uni.careerOutcomes.medianSalary;
  if (key === "research.prestige") return uni.research.prestige;
  if (key === "scores.academics") return uni.scores.academics;
  return uni[key as keyof typeof uni] as number;
}

export default function RankingsPage() {
  const [sortKey, setSortKey] = useState<SortKey>("ranking");
  const [filterType, setFilterType] = useState<string>("All");

  const types = ["All", "Private", "Public", "International"];

  const sorted = [...universities]
    .filter(u => filterType === "All" || u.type === filterType)
    .sort((a, b) => {
      if (sortKey === "ranking" || sortKey === "acceptanceRate") {
        return getValue(a, sortKey) - getValue(b, sortKey);
      }
      return getValue(b, sortKey) - getValue(a, sortKey);
    });

  return (
    <div className="min-h-screen px-4 py-10 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tight mb-2">Rankings</h1>
        <p className="text-muted-foreground">Sort and filter {universities.length.toLocaleString()}+ universities by what matters to you.</p>
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        <div className="flex gap-2 flex-wrap">
          {sortOptions.map(opt => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.key}
                onClick={() => setSortKey(opt.key)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  sortKey === opt.key
                    ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                    : "bg-card text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {opt.label}
              </button>
            );
          })}
        </div>
        <div className="flex gap-2">
          {types.map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                filterType === t
                  ? "bg-accent/20 text-foreground border-accent/50"
                  : "bg-card text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {sorted.map((uni, i) => (
          <motion.div
            key={uni.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <Link
              href={`/university/${uni.id}`}
              className="group flex items-center gap-6 p-5 rounded-2xl border border-border/60 bg-card hover:bg-muted/60 hover:border-border transition-all"
            >
              <div className="text-3xl font-black font-mono w-12 text-center" style={{ color: uni.color }}>
                {i + 1}
              </div>

              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: uni.color }} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-bold text-lg group-hover:text-foreground transition-colors">{uni.name}</span>
                  <Badge variant="outline" className="border-border text-xs text-muted-foreground hidden sm:inline-flex">{uni.type}</Badge>
                </div>
                <div className="text-sm text-muted-foreground mt-0.5">{uni.location}</div>
              </div>

              <div className="hidden md:flex items-center gap-8 text-right flex-shrink-0">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Median Salary</div>
                  <div className="font-mono font-bold text-emerald-400">${(uni.careerOutcomes.medianSalary / 1000).toFixed(0)}k</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Accept Rate</div>
                  <div className="font-mono font-bold">{uni.acceptanceRate}%</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">ROI</div>
                  <div className="font-mono font-bold">{uni.annualROI}/100</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Research</div>
                  <div className="font-mono font-bold">{uni.research.prestige}/100</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Satisfaction</div>
                  <div className="font-mono font-bold">{uni.studentSatisfaction}/100</div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {sorted.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          No universities match this filter.
        </div>
      )}
    </div>
  );
}
