"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  LayoutDashboard,
  BookOpen,
  Rocket,
  Download,
} from "lucide-react";

const modules = [
  {
    id: "narrative",
    title: "Narrative Workspace",
    description:
      "Structure your executive summary, problem statement, PR launch and strategy in one clean, markdown-powered workspace.",
    icon: FileText,
    color: "indigo",
    image: "/images/narrative.jpeg",
  },
  {
    id: "board",
    title: "Sprint Board",
    description:
      "Plan weekly sprints, assign tasks, and track execution with a focused, Jira-style board.",
    icon: LayoutDashboard,
    color: "blue",
    image: "/images/tasks.jpeg",
  },
  {
    id: "docs",
    title: "Documentation Hub",
    description:
      "Centralized knowledge system for research, competitors, GTM notes, and strategic decisions.",
    icon: BookOpen,
    color: "emerald",
    image: "/images/document.jpeg",
  },
  {
    id: "investor",
    title: "Stakeholder View",
    description:
      "Generate clean updates, traction metrics and downloadable reports for investors and advisors.",
    icon: Rocket,
    color: "purple",
    image: undefined,
  },
];

export default function ProductShowcase() {
  const [activeModule, setActiveModule] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="w-full mt-20"
    >
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 md:p-10 shadow-xl">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* LEFT COLUMN */}
          <div className="w-full lg:w-[45%] space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Inside SprintPlanner
              </h3>
              <p className="text-slate-500 mt-2">
                Strategy. Execution. Knowledge. Growth. One unified system.
              </p>
            </div>

            {modules.map((module, index) => {
              const isActive = index === activeModule;

              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(index)}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border ${
                    isActive
                      ? "bg-white shadow-md border-slate-200"
                      : "bg-slate-50 border-transparent hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isActive
                          ? "bg-primary text-white"
                          : "bg-white border border-slate-200 text-slate-400"
                      }`}
                    >
                      <module.icon className="w-6 h-6" />
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {module.title}
                      </h4>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-sm text-slate-600 mt-4"
                      >
                        {module.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN — image + previous UI combined */}
          <div className="w-full lg:w-[55%] bg-slate-50 rounded-2xl border border-slate-200 p-8 flex items-center justify-center min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md space-y-6"
              >
                {/* Image from public/images when available */}
                {modules[activeModule].image && (
                  <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 shadow-lg bg-white aspect-video">
                    <Image
                      src={modules[activeModule].image!}
                      alt={modules[activeModule].title}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                  </div>
                )}

                {/* Previous UI mockup for each module */}
                {activeModule === 0 && (
                  <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 space-y-4">
                    <div className="font-semibold text-slate-800 text-lg">
                      Executive Summary
                    </div>
                    <div className="h-3 bg-slate-100 rounded w-4/5" />
                    <div className="h-3 bg-slate-100 rounded w-full" />
                    <div className="h-3 bg-slate-100 rounded w-3/4" />
                    <div className="pt-4 border-t border-slate-100">
                      <div className="h-2 bg-indigo-200 rounded w-1/3" />
                    </div>
                  </div>
                )}

                {activeModule === 1 && (
                  <div className="flex gap-4">
                    {["To Do", "In Progress"].map((col, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-white rounded-xl border border-slate-200 p-4 space-y-4"
                      >
                        <div className="text-xs font-semibold text-slate-500">
                          {col}
                        </div>
                        {[1, 2].map((task) => (
                          <div
                            key={task}
                            className="bg-slate-50 rounded-lg p-3 border border-slate-100"
                          >
                            <div className="h-2 bg-blue-200 rounded w-3/4 mb-2" />
                            <div className="h-2 bg-slate-200 rounded w-1/2" />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {activeModule === 2 && (
                  <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
                    <div className="text-lg font-semibold text-slate-900 mb-4">
                      User Reviews & Insights
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 bg-emerald-100 rounded w-4/5" />
                      <div className="h-3 bg-slate-100 rounded w-full" />
                      <div className="h-3 bg-slate-100 rounded w-3/4" />
                      <div className="h-3 bg-slate-100 rounded w-2/3" />
                    </div>
                  </div>
                )}

                {activeModule === 3 && (
                  <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="font-semibold text-slate-900">
                        Investor Update
                      </div>
                      <button className="flex items-center gap-2 text-sm font-medium text-purple-600">
                        <Download className="w-4 h-4" />
                        PDF
                      </button>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-slate-700">
                          Traction
                        </span>
                        <span className="text-emerald-500 font-semibold">
                          +124%
                        </span>
                      </div>
                      <div className="flex items-end gap-2 h-20">
                        {[30, 60, 50, 80, 70, 100].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-purple-200 rounded-t"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
