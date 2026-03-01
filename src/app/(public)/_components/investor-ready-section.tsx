"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, BarChart3, MessageCircle, ArrowUpRight } from "lucide-react";

const artefacts = [
  {
    icon: FileText,
    title: "Narrative memo",
    body: "Clear 1-2 page story created from your real execution data.",
  },
  {
    icon: BarChart3,
    title: "Metrics snapshot",
    body: "A quick overview of validation progress — not vanity numbers.",
  },
  {
    icon: MessageCircle,
    title: "Investor Q&A workspace",
    body: "Async Q&A layer, automatically summarised and organized.",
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
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function InvestorReadySection() {
  return (
    <section
      id="investor-ready"
      className="relative w-full py-24 lg:py-32 bg-slate-900 overflow-hidden text-white"
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />

      {/* Blue glow */}
      <div className="absolute top-0 left-1/2 -ml-[20rem] w-[40rem] h-64 bg-blue-500/20 blur-[100px] rounded-full" />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="mb-16 flex flex-col items-center text-center gap-5 max-w-2xl mx-auto">
          <Badge className="rounded-full bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 text-sm font-semibold text-blue-400">
            Investor-Ready Outputs
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Your sprint becomes an{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-200">
              investor-proof
            </span>{" "}
            artefact.
          </h2>

          <p className="text-base text-slate-300 md:text-lg font-medium">
            Instead of forcing a pitch deck, SprintPlanner turns your real
            execution data into usable, high-signal investor artefacts.
          </p>
        </div>

        {/* Cards */}
        <motion.div
          className="grid gap-6 grid-cols-1 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {artefacts.map(({ icon: Icon, title, body }) => (
            <motion.div key={title} variants={cardVariants}>
              <Card className="h-full rounded-3xl border-slate-700/50 bg-slate-800/40 shadow-xl backdrop-blur-xl hover:bg-slate-800/60 hover:border-slate-600 transition-all duration-300 group">
                <CardContent className="p-8 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-700/50 shadow-inner group-hover:scale-110 transition-transform">
                      <Icon className="h-7 w-7 text-blue-400" />
                    </div>

                    <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                    <p className="text-sm font-medium text-slate-400 leading-relaxed">
                      {body}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
