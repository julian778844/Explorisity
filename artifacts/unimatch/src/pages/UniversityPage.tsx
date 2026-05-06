import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { universities } from "@/data/universities";
import { MapPin, Users, Building2, TrendingUp, Briefcase, BookOpen, Star, Globe, DollarSign, Microscope, Zap, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import RadarChart from "@/components/RadarChart";

export default function UniversityPage() {
  const { id } = useParams<{ id: string }>();
  const uni = universities.find(u => u.id === id);

  if (!uni) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4">
        <div>
          <div className="text-5xl mb-4">🎓</div>
          <h1 className="text-2xl font-bold mb-2">University not found</h1>
          <p className="text-muted-foreground mb-6">No data for "{id}"</p>
          <Link href="/rankings" className="text-primary hover:underline">Browse all universities →</Link>
        </div>
      </div>
    );
  }

  const radarData = [
    { subject: "Academics", [uni.shortName]: uni.scores.academics },
    { subject: "Career", [uni.shortName]: uni.scores.career },
    { subject: "Research", [uni.shortName]: uni.scores.research },
    { subject: "Social", [uni.shortName]: uni.scores.social },
    { subject: "Diversity", [uni.shortName]: uni.scores.diversity },
    { subject: "Value", [uni.shortName]: uni.scores.value },
    { subject: "Athletics", [uni.shortName]: uni.scores.athletics },
  ];

  const otherUnis = universities.filter(u => u.id !== uni.id).slice(0, 4);

  return (
    <div className="min-h-screen px-4 py-10 max-w-7xl mx-auto">
      <Link href="/rankings" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to Rankings
      </Link>

      <div className="relative rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden mb-8 p-8">
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: `radial-gradient(circle at top left, ${uni.color}, transparent 60%)` }}
        />
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-5 h-5 rounded-full" style={{ backgroundColor: uni.color }} />
                <div className="flex gap-2">
                  <Badge variant="outline" className="border-white/20 text-xs">{uni.type}</Badge>
                  <Badge variant="outline" className="border-white/20 text-xs">{uni.country}</Badge>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">{uni.name}</h1>
              <p className="text-muted-foreground flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4" /> {uni.location}
              </p>
              <p className="text-muted-foreground/80 max-w-2xl leading-relaxed">{uni.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {uni.campusCulture.map(c => (
                  <Badge key={c} variant="secondary" className="bg-white/5 text-xs">{c}</Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 min-w-[200px]">
              {[
                { label: "Global Ranking", value: `#${uni.ranking}`, icon: Award },
                { label: "Acceptance Rate", value: `${uni.acceptanceRate}%`, icon: Zap },
                { label: "Enrollment", value: uni.enrollment.toLocaleString(), icon: Users },
                { label: "Annual Tuition", value: `$${(uni.tuition / 1000).toFixed(0)}k`, icon: DollarSign },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                    <div className="font-mono font-bold text-sm">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Career Outcomes
            </h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 rounded-xl bg-white/5">
                <div className="text-2xl font-black text-emerald-400">${(uni.careerOutcomes.medianSalary / 1000).toFixed(0)}k</div>
                <div className="text-xs text-muted-foreground mt-1">Median Salary</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5">
                <div className="text-2xl font-black text-blue-400">{uni.careerOutcomes.employmentRate}%</div>
                <div className="text-xs text-muted-foreground mt-1">Employment Rate</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5">
                <div className="text-2xl font-black text-violet-400">{uni.annualROI}/100</div>
                <div className="text-xs text-muted-foreground mt-1">ROI Score</div>
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Top Employers</div>
              <div className="flex flex-wrap gap-2">
                {uni.careerOutcomes.topCompanies.map(c => (
                  <Badge key={c} variant="outline" className="border-white/10 text-xs">{c}</Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
              <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Top Majors
              </h2>
              <ul className="space-y-2">
                {uni.topMajors.map(m => (
                  <li key={m} className="text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: uni.color }} />
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
              <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <Microscope className="w-4 h-4" /> Research
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Prestige Score</span>
                  <span className="font-mono font-bold">{uni.research.prestige}/100</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: uni.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${uni.research.prestige}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Annual Spend</span>
                  <span className="font-mono font-bold">${uni.research.annualSpend}B</span>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-2">Internship Score</div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-cyan-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${uni.internships.score}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                    <span className="font-mono text-sm">{uni.internships.score}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4" /> Campus Life
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Weather", value: uni.lifestyle.weather },
                { label: "City Type", value: uni.lifestyle.city },
                { label: "Housing Cost", value: uni.lifestyle.housingCost },
                { label: "Campus Size", value: uni.lifestyle.campusSize },
              ].map(({ label, value }) => (
                <div key={label} className="p-3 rounded-xl bg-white/5">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{label}</div>
                  <div className="text-sm font-medium">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
              <h2 className="font-bold text-sm uppercase tracking-widest text-emerald-400/80 mb-4">Strengths</h2>
              <ul className="space-y-2">
                {uni.strengths.map(s => (
                  <li key={s} className="text-sm flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">+</span>
                    <span className="text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
              <h2 className="font-bold text-sm uppercase tracking-widest text-red-400/80 mb-4">Watch Out</h2>
              <ul className="space-y-2">
                {uni.weaknesses.map(w => (
                  <li key={w} className="text-sm flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">−</span>
                    <span className="text-muted-foreground">{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
              <Star className="w-4 h-4" /> Famous Alumni
            </h2>
            <div className="flex flex-wrap gap-2">
              {uni.famousAlumni.map(a => (
                <Badge key={a} variant="secondary" className="bg-white/5 text-sm">{a}</Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4">Score Breakdown</h2>
            <div className="h-[280px]">
              <RadarChart
                data={radarData}
                keys={[uni.shortName]}
                colors={[uni.color]}
              />
            </div>
            <div className="mt-4 space-y-2">
              {Object.entries(uni.scores).map(([key, val]) => (
                <div key={key} className="flex items-center gap-3">
                  <div className="text-xs text-muted-foreground capitalize w-20 flex-shrink-0">{key}</div>
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: uni.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${val}%` }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                    />
                  </div>
                  <div className="text-xs font-mono w-8 text-right">{val}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4">Internship Access</h2>
            <div className="text-3xl font-black mb-2" style={{ color: uni.color }}>{uni.internships.score}/100</div>
            <div className="flex flex-wrap gap-2">
              {uni.internships.topIndustries.map(ind => (
                <Badge key={ind} variant="outline" className="border-white/10 text-xs">{ind}</Badge>
              ))}
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4">Student Pulse</h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Satisfaction</span>
                  <span className="font-mono">{uni.studentSatisfaction}/100</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-emerald-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${uni.studentSatisfaction}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Preference Rate</span>
                  <span className="font-mono">{uni.preferencePercent}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-violet-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${uni.preferencePercent}%` }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                  />
                </div>
              </div>
            </div>
          </div>

          <Link
            href={`/compare?a=${uni.id}`}
            className="block w-full text-center px-6 py-3 rounded-xl border border-primary/50 text-primary hover:bg-primary/10 font-semibold text-sm transition-all"
          >
            Compare {uni.shortName} →
          </Link>
        </div>
      </div>

      <div className="bg-gradient-to-br from-primary/10 via-white/[0.02] to-accent/10 border border-white/10 rounded-2xl p-6 mb-10">
        <h2 className="font-bold mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4 text-violet-400" /> AI Assessment
        </h2>
        <p className="text-muted-foreground leading-relaxed">{uni.aiSummary}</p>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Compare with Others</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {otherUnis.map(other => (
            <Link
              key={other.id}
              href={`/compare?a=${uni.id}&b=${other.id}`}
              className="group p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: other.color }} />
                <span className="font-bold text-sm">{other.shortName}</span>
              </div>
              <div className="text-xs text-muted-foreground">{other.location}</div>
              <div className="text-xs text-primary mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Compare →</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function Award({ className }: { className?: string }) {
  return <TrendingUp className={className} />;
}
