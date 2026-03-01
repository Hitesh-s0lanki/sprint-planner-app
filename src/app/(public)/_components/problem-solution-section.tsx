"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, ListChecks, Clock3, Zap, CheckCircle2, TrendingUp } from "lucide-react";

const problems = [
  {
    icon: Clock3,
    title: "Ideas die in long planning cycles",
    body: "By the time you finish your 30-page deck, the market and energy have already moved on.",
  },
  {
    icon: ListChecks,
    title: "No clear weekly focus",
    body: "You're juggling validation, building, docs, and investor updates without a stable system.",
  },
  {
    icon: Brain,
    title: "Too much theory, not enough doing",
    body: "You read playbooks and threads, but translating them into structured execution is hard.",
  },
];

const solutions = [
  {
    icon: Zap,
    title: "4-week sprint scaffolding",
    body: "A pre-built execution framework that guides you week by week.",
  },
  {
    icon: CheckCircle2,
    title: "Done-for-you venture artefacts",
    body: "Narratives, user flows, and summaries generated as you execute.",
  },
  {
    icon: TrendingUp,
    title: "Execution-first, not deck-first",
    body: "Real work first. Story and investor clarity come from progress.",
  },
];

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export function ProblemSolutionSection() {
  return (
    <section
      id="problem-solution"
      className="relative w-full py-24 lg:py-32 bg-slate-50 overflow-hidden"
    >
      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="mb-16 flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
          <Badge className="rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700 shadow-sm hover:bg-indigo-200 transition-colors">
            Why SprintPlanner
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Founders don&apos;t need more ideas. <br className="hidden md:block"/>
            <span className="text-primary">They need execution rails.</span>
          </h2>
          <p className="max-w-xl text-base text-slate-600 md:text-lg font-medium">
            SprintPlanner turns ambiguity into a time-boxed 4-week execution system, so you actually ship.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 lg:gap-12 md:grid-cols-2 items-stretch">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full rounded-3xl border-slate-200/60 bg-white/60 shadow-xl shadow-slate-200/40 backdrop-blur-md overflow-hidden relative group">
              <div className="absolute top-0 left-0 w-2 h-full bg-slate-300 transition-colors group-hover:bg-slate-400" />
              <CardContent className="p-8 sm:p-10 space-y-8">
                <div className="space-y-2">
                  <p className="text-sm font-bold uppercase tracking-widest text-slate-400">
                    The Reality Today
                  </p>
                  <h3 className="text-2xl font-bold text-slate-800">The Idea Trap</h3>
                </div>

                <motion.div 
                  className="space-y-6"
                  variants={listVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {problems.map(({ icon: Icon, title, body }) => (
                    <motion.div key={title} variants={itemVariants} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 shadow-inner">
                        <Icon className="h-6 w-6 text-slate-500" />
                      </div>
                      <div className="pt-1">
                        <p className="text-lg font-bold text-slate-800 mb-1">
                          {title}
                        </p>
                        <p className="text-sm font-medium text-slate-600 leading-relaxed">{body}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full rounded-3xl border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 shadow-xl shadow-primary/10 overflow-hidden relative group">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary transition-all group-hover:w-3" />
              <CardContent className="p-8 sm:p-10 space-y-8 relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Zap className="w-32 h-32 text-primary" />
                </div>
                
                <div className="space-y-2 relative z-10">
                  <p className="text-sm font-bold uppercase tracking-widest text-primary">
                    What Changes
                  </p>
                  <h3 className="text-2xl font-bold text-slate-900">The Execution Engine</h3>
                </div>

                <motion.div 
                  className="space-y-6 relative z-10"
                  variants={listVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {solutions.map(({ icon: Icon, title, body }) => (
                    <motion.div key={title} variants={itemVariants} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/30">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="pt-1">
                        <p className="text-lg font-bold text-slate-900 mb-1">
                          {title}
                        </p>
                        <p className="text-sm font-medium text-slate-700 leading-relaxed">{body}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
