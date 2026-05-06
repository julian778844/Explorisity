import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { universities } from "@/data/universities";
import UniversitySelector from "@/components/UniversitySelector";
import MetricBar from "@/components/MetricBar";
import RadarChart from "@/components/RadarChart";
import VoteWidget from "@/components/VoteWidget";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, BookOpen, Briefcase, TrendingUp, DollarSign, Award, Microscope } from "lucide-react";

export default function ComparePage() {
  const search = useSearch();
  const params = new URLSearchParams(search);

  const [uniAId, setUniAId] = useState(params.get("a") || "");
  const [uniBId, setUniBId] = useState(params.get("b") || "");

  useEffect(() => {
    const p = new URLSearchParams(search);
    setUniAId(p.get("a") || "");
    setUniBId(p.get("b") || "");
  }, [search]);

  const uniA = universities.find(u => u.id === uniAId);
  const uniB = universities.find(u => u.id === uniBId);

  const radarData = uniA && uniB ? [
    { subject: "Academics", [uniA.shortName]: uniA.scores.academics, [uniB.shortName]: uniB.scores.academics },
    { subject: "Career", [uniA.shortName]: uniA.scores.career, [uniB.shortName]: uniB.scores.career },
    { subject: "Research", [uniA.shortName]: uniA.scores.research, [uniB.shortName]: uniB.scores.research },
    { subject: "Social", [uniA.shortName]: uniA.scores.social, [uniB.shortName]: uniB.scores.social },
    { subject: "Diversity", [uniA.shortName]: uniA.scores.diversity, [uniB.shortName]: uniB.scores.diversity },
    { subject: "Value", [uniA.shortName]: uniA.scores.value, [uniB.shortName]: uniB.scores.value },
    { subject: "Athletics", [uniA.shortName]: uniA.scores.athletics, [uniB.shortName]: uniB.scores.athletics },
  ] : [];

  return (
    <div className="min-h-screen px-4 py-10 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-black tracking-tight mb-2">Head-to-Head</h1>
        <p className="text-muted-foreground">Select two universities to compare across every dimension.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 max-w-2xl">
        <UniversitySelector value={uniAId} onChange={setUniAId} placeholder="University A..." />
        <UniversitySelector value={uniBId} onChange={setUniBId} placeholder="University B..." />
      </div>

      <AnimatePresence>
        {uniA && uniB && (
          <motion.div
            key={`${uniAId}-${uniBId}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-2 gap-4">
              {[uniA, uniB].map((uni, i) => (
                <div
                  key={uni.id}
                  className="relative p-6 rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden"
                >
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{ background: `radial-gradient(circle at ${i === 0 ? "top left" : "top right"}, ${uni.color}, transparent 70%)` }}
                  />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: uni.color }} />
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">{uni.type} · {uni.country}</span>
                    </div>
                    <h2 className="text-2xl font-black mb-1">{uni.shortName}</h2>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
                      <MapPin className="w-3 h-3" /> {uni.location}
                    </p>
                    <p className="text-sm text-muted-foreground/80 line-clamp-3">{uni.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {uni.campusCulture.map(c => (
                        <Badge key={c} variant="secondary" className="text-xs bg-white/5">{c}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
                <h3 className="font-bold mb-6 text-sm uppercase tracking-widest text-muted-foreground">Performance Radar</h3>
                <div className="h-[320px]">
                  <RadarChart
                    data={radarData}
                    keys={[uniA.shortName, uniB.shortName]}
                    colors={[uniA.color, uniB.color]}
                  />
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  {[uniA, uniB].map(u => (
                    <div key={u.id} className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: u.color }} />
                      <span>{u.shortName}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
                <h3 className="font-bold mb-6 text-sm uppercase tracking-widest text-muted-foreground">Key Metrics</h3>
                <div className="space-y-1">
                  <MetricBar
                    label="Acceptance Rate"
                    valueA={uniA.acceptanceRate}
                    valueB={uniB.acceptanceRate}
                    max={100}
                    colorA={uniA.color}
                    colorB={uniB.color}
                    formatValue={v => `${v}%`}
                    reverseWinner
                  />
                  <MetricBar
                    label="Median Salary"
                    valueA={uniA.careerOutcomes.medianSalary}
                    valueB={uniB.careerOutcomes.medianSalary}
                    max={150000}
                    colorA={uniA.color}
                    colorB={uniB.color}
                    formatValue={v => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <MetricBar
                    label="Annual Tuition"
                    valueA={uniA.tuition}
                    valueB={uniB.tuition}
                    max={70000}
                    colorA={uniA.color}
                    colorB={uniB.color}
                    formatValue={v => `$${(v / 1000).toFixed(0)}k`}
                    reverseWinner
                  />
                  <MetricBar
                    label="Employment Rate"
                    valueA={uniA.careerOutcomes.employmentRate}
                    valueB={uniB.careerOutcomes.employmentRate}
                    max={100}
                    colorA={uniA.color}
                    colorB={uniB.color}
                    formatValue={v => `${v}%`}
                  />
                  <MetricBar
                    label="Research Prestige"
                    valueA={uniA.research.prestige}
                    valueB={uniB.research.prestige}
                    max={100}
                    colorA={uniA.color}
                    colorB={uniB.color}
                    formatValue={v => `${v}/100`}
                  />
                  <MetricBar
                    label="ROI Score"
                    valueA={uniA.annualROI}
                    valueB={uniB.annualROI}
                    max={100}
                    colorA={uniA.color}
                    colorB={uniB.color}
                    formatValue={v => `${v}/100`}
                  />
                  <MetricBar
                    label="Student Satisfaction"
                    valueA={uniA.studentSatisfaction}
                    valueB={uniB.studentSatisfaction}
                    max={100}
                    colorA={uniA.color}
                    colorB={uniB.color}
                    formatValue={v => `${v}/100`}
                  />
                  <MetricBar
                    label="Enrollment"
                    valueA={uniA.enrollment}
                    valueB={uniB.enrollment}
                    max={60000}
                    colorA={uniA.color}
                    colorB={uniB.color}
                    formatValue={v => v.toLocaleString()}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: BookOpen, label: "Top Majors", keyA: uniA.topMajors, keyB: uniB.topMajors },
                { icon: TrendingUp, label: "Strengths", keyA: uniA.strengths, keyB: uniB.strengths },
                { icon: Briefcase, label: "Top Employers", keyA: uniA.careerOutcomes.topCompanies, keyB: uniB.careerOutcomes.topCompanies },
              ].map(({ icon: Icon, label, keyA, keyB }) => (
                <div key={label} className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">{label}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[{ uni: uniA, items: keyA }, { uni: uniB, items: keyB }].map(({ uni, items }) => (
                      <div key={uni.id}>
                        <div className="text-xs font-bold mb-2" style={{ color: uni.color }}>{uni.shortName}</div>
                        <ul className="space-y-1">
                          {items.slice(0, 4).map(item => (
                            <li key={item} className="text-xs text-muted-foreground">{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[uniA, uniB].map(uni => (
                <div key={uni.id} className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: uni.color }} />
                    <h3 className="font-bold">{uni.shortName} — AI Summary</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{uni.aiSummary}</p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-emerald-400 uppercase tracking-wider mb-2">Strengths</div>
                      <ul className="space-y-1">
                        {uni.strengths.map(s => (
                          <li key={s} className="text-xs text-muted-foreground flex items-center gap-1">
                            <span className="text-emerald-400">+</span> {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-xs text-red-400 uppercase tracking-wider mb-2">Watch Out</div>
                      <ul className="space-y-1">
                        {uni.weaknesses.map(w => (
                          <li key={w} className="text-xs text-muted-foreground flex items-center gap-1">
                            <span className="text-red-400">−</span> {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8">
              <VoteWidget
                schoolAId={uniA.id}
                schoolAName={uniA.shortName}
                schoolAColor={uniA.color}
                schoolBId={uniB.id}
                schoolBName={uniB.shortName}
                schoolBColor={uniB.color}
                initialVotesA={uniA.preferencePercent * 500}
                initialVotesB={uniB.preferencePercent * 500}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {(!uniA || !uniB) && (
        <div className="text-center py-24 text-muted-foreground">
          <div className="text-5xl mb-4">⚡</div>
          <p className="text-lg font-medium">Pick two schools to start comparing</p>
          <p className="text-sm mt-2 opacity-60">Data on 20+ universities — academics, careers, cost, and more</p>
        </div>
      )}
    </div>
  );
}
