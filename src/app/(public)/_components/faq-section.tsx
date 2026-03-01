"use client";

import { motion } from "motion/react";
import {
  Accordion,
  AccordionItem,
  AccordionContent,
} from "@/components/ui/accordion";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus, Minus, MessageCircleQuestion } from "lucide-react";
import { cn } from "@/lib/utils";
import { ShiningBadge } from "@/components/shining-badge";

const faqs = [
  {
    question: "What is SprintPlanner?",
    answer:
      "SprintPlanner is a venture OS that helps you turn raw ideas into structured, executable 4-week sprints. It gives you a weekly focus, tasks, and investor-ready artefacts as you execute.",
  },
  {
    question: "Who is SprintPlanner for?",
    answer:
      "It’s built for solo builders, small teams, and early-stage investors or studios who want a repeatable way to validate and launch ideas without getting stuck in planning mode.",
  },
  {
    question: "How does a 4-week sprint work?",
    answer:
      "Each sprint is broken into four themed weeks: clarity & validation, MVP blueprint, build & ship, and launch & narrative. You get prompts, checklists, and structure for each week so you always know what to work on next.",
  },
  {
    question: "Do I need to be a technical founder?",
    answer:
      "No. SprintPlanner is execution-first, not code-first. You can use it to validate problems, design journeys, run experiments, and collaborate with technical or non-technical partners.",
  },
  {
    question: "Can I run multiple ideas at once?",
    answer:
      "You can, but we strongly recommend focusing on one idea per sprint. The system is opinionated towards depth over juggling, so you give each idea a fair 4-week shot.",
  },
  {
    question: "What do I get at the end of a sprint?",
    answer:
      "You walk away with a validated (or invalidated) idea, a basic product or prototype, a clear narrative memo, a metrics snapshot, and a roadmap for what to do next.",
  },
  {
    question: "Can my team collaborate inside SprintPlanner?",
    answer:
      "Yes. You can invite collaborators, share sprint timelines, assign tasks, and keep one shared place for decisions, experiments, and learnings.",
  },
  {
    question: "Is there a free way to try SprintPlanner?",
    answer:
      "We plan to offer at least one free sprint so you can experience the full 4-week flow before committing. Pricing beyond that will be simple and sprint-based.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative w-full py-24 lg:py-32 bg-slate-50 overflow-hidden"
    >
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-200/40 rounded-full blur-3xl opacity-50" />

      <div className="container max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}

        <motion.div
          className="mb-16 text-center flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <ShiningBadge
            primaryText="FAQ"
            icon={<MessageCircleQuestion className="w-4 h-4" />}
            className="mb-16 text-center flex flex-col items-center gap-4"
          />
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Got questions?{" "}
            <span className="text-primary">We&apos;ve got answers.</span>
          </h2>
          <p className="max-w-xl text-base text-slate-600 md:text-lg font-medium">
            Everything you need to know before you start your first 4-week
            sprint.
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="border-none bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
              >
                <AccordionPrimitive.Header className="flex">
                  <AccordionPrimitive.Trigger
                    className={cn(
                      "group flex flex-1 items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20",
                    )}
                  >
                    <span className="text-base font-bold text-slate-800 md:text-lg">
                      {faq.question}
                    </span>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-all group-hover:bg-primary/10 group-hover:text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-white">
                      <Plus className="h-4 w-4 transition-transform duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:hidden" />
                      <Minus className="h-4 w-4 transition-transform duration-300 hidden group-data-[state=open]:block" />
                    </div>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionContent className="px-6 pb-6 pt-0 text-base leading-relaxed text-slate-600 font-medium">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
