"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Users,
  DollarSign,
  Sparkles,
  MessageCircleQuestion,
} from "lucide-react";
import { ShiningBadge } from "@/components/shining-badge";

const personas = [
  {
    icon: User,
    tag: "Solo builder",
    title: "Individuals validating ideas",
    body: "Perfect if you want to stop planning and start executing. Get out of your head and into the market.",
    chips: ["Side project", "First-time founder", "Operator → Builder"],
    gradient: "from-blue-500/20 to-indigo-500/20",
    iconColor: "text-blue-600",
  },
  {
    icon: Users,
    tag: "Startup team",
    title: "Small teams needing clarity",
    body: "Ideal for teams stuck between too many ideas and no direction. Align everyone on one core mission.",
    chips: ["Idea maze", "Early-stage", "Clarity framework"],
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-600",
  },
  {
    icon: DollarSign,
    tag: "Investor",
    title: "Investors running sprints",
    body: "Useful for testing founders through real execution. See how they ship instead of how they pitch.",
    chips: ["Venture studio", "Scouts", "Pilot sprint"],
    gradient: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function WhoItsForSection() {
  return (
    <section
      id="who-its-for"
      className="relative w-full py-24 lg:py-32 bg-slate-50 overflow-hidden"
    >
      <div className="absolute top-0 right-0 -m-32 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -m-32 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl opacity-50" />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="mb-16 flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
          <ShiningBadge
            primaryText="Who is it for?"
            icon={<MessageCircleQuestion className="w-4 h-4" />}
            className="mb-16 text-center flex flex-col items-center gap-4"
          />
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Built for people{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-900">
              serious about execution.
            </span>
          </h2>
          <p className="text-base text-slate-600 md:text-lg font-medium">
            If you want a 4-week structured execution sprint, this is
            specifically made for you.
          </p>
        </div>

        {/* Cards */}
        <motion.div
          className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {personas.map(
            ({ icon: Icon, tag, title, body, chips, gradient, iconColor }) => (
              <motion.div key={tag} variants={cardVariants}>
                <Card className="h-full rounded-3xl border-slate-200/60 bg-white/80 shadow-lg shadow-slate-200/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm overflow-hidden group">
                  <CardContent className="p-8 space-y-6 relative h-full flex flex-col">
                    {/* Decorative background flare */}
                    <div
                      className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${gradient} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`}
                    />

                    <div className="flex items-start justify-between relative z-10">
                      <Badge
                        variant="outline"
                        className="rounded-full bg-white/50 border-slate-200 text-xs font-bold text-slate-700 uppercase tracking-widest px-3 py-1 shadow-sm"
                      >
                        {tag}
                      </Badge>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 shadow-inner group-hover:rotate-6 transition-transform">
                        <Icon className={`h-6 w-6 ${iconColor}`} />
                      </div>
                    </div>

                    <div className="relative z-10 flex-1 space-y-3">
                      <h3 className="text-2xl font-bold text-slate-900 leading-tight">
                        {title}
                      </h3>
                      <p className="text-sm font-medium text-slate-600 leading-relaxed">
                        {body}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2 relative z-10 mt-auto">
                      {chips.map((chip) => (
                        <span
                          key={chip}
                          className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                        >
                          <Sparkles className="w-3 h-3 text-slate-400" />
                          {chip}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ),
          )}
        </motion.div>
      </div>
    </section>
  );
}
