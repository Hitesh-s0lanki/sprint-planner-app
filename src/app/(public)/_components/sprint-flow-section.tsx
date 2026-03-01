"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Lightbulb, Wrench, Megaphone, ArrowRight } from "lucide-react";

const phases = [
  {
    week: "Week 1",
    label: "Clarity & validation",
    icon: Lightbulb,
    color: "from-amber-400 to-orange-500",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
    bullets: [
      "Define real problem & persona.",
      "Set validation experiments.",
      "Generate your narrative draft.",
    ],
  },
  {
    week: "Week 2",
    label: "MVP blueprint",
    icon: Target,
    color: "from-blue-400 to-indigo-500",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
    bullets: [
      "Map user journey.",
      "Prioritize features.",
      "Create execution tickets.",
    ],
  },
  {
    week: "Week 3",
    label: "Build & ship",
    icon: Wrench,
    color: "from-emerald-400 to-teal-500",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
    bullets: [
      "Work on core modules.",
      "Track shipped vs blocked.",
      "Log learnings for story.",
    ],
  },
  {
    week: "Week 4",
    label: "Launch & story",
    icon: Megaphone,
    color: "from-purple-400 to-pink-500",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    bullets: ["Final narrative memo.", "Metrics snapshot.", "Launch assets."],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 20 },
  },
};

export function SprintFlowSection() {
  return (
    <section
      id="sprint-flow"
      className="relative w-full py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="mb-16 flex flex-col items-center text-center gap-4">
          <Badge className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary shadow-sm">
            4-Week Sprint Playbook
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl max-w-2xl">
            One clear path from idea to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">launch.</span>
          </h2>
          <p className="max-w-xl text-base text-slate-600 md:text-lg font-medium">
            Each week has one focus — with tasks, templates, and checkpoints designed to maintain your momentum.
          </p>
        </div>

        {/* Sprint Cards */}
        <motion.div 
          className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Connector Line (visible on large screens) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10 -translate-y-12" />

          {phases.map((phase, index) => (
            <motion.div key={phase.week} variants={cardVariants} className="relative group">
              {/* Arrow Connector between cards on desktop */}
              {index < phases.length - 1 && (
                <div className="hidden lg:flex absolute -right-5 top-14 z-20 items-center justify-center w-10 h-10">
                  <ArrowRight className="text-slate-300 w-6 h-6" />
                </div>
              )}

              <Card className="h-full rounded-3xl border-slate-200 bg-white shadow-lg shadow-slate-200/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden relative">
                {/* Top decorative gradient bar */}
                <div className={`h-2 w-full bg-gradient-to-r ${phase.color}`} />
                
                <CardContent className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                      {phase.week}
                    </span>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${phase.bgColor} shadow-inner group-hover:scale-110 transition-transform`}>
                      <phase.icon className={`h-6 w-6 ${phase.iconColor}`} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 leading-tight">
                    {phase.label}
                  </h3>

                  <ul className="space-y-3">
                    {phase.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm text-slate-600 font-medium items-start">
                        <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 bg-gradient-to-r ${phase.color}`} />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
