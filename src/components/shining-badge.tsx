"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface ShiningBadgeProps {
  icon?: ReactNode;
  primaryText: string;
  secondaryText?: string;
  showArrow?: boolean;
  onClick?: () => void;
  className?: string;
}

export function ShiningBadge({
  icon,
  primaryText,
  secondaryText,
  showArrow = false,
  onClick,
  className,
}: ShiningBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      onClick={onClick}
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center",
        className,
      )}
    >
      {/* Glow Layer */}
      <div className="absolute inset-0 rounded-full opacity-40 group-hover:opacity-70 transition-all duration-300" />

      {/* Shine Sweep */}
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div className="absolute inset-y-0 -left-20 w-20 rotate-12 group-hover:translate-x-[250%] transition-transform duration-1000 ease-out" />
      </div>

      {/* Badge */}
      <div
        className="relative flex items-center gap-2 px-5 py-2 rounded-full 
                     backdrop-blur-md 
                      border border-slate-200/60 
                      shadow-md 
                      text-xs font-medium 
                      transition-all duration-300 badge-grad"
      >
        {icon && <span className=" text-white flex items-center">{icon}</span>}

        <span className="font-semibold text-white">{primaryText}</span>

        {secondaryText && (
          <>
            <span className="text-white mx-1">|</span>
            <span className="text-white">{secondaryText}</span>
          </>
        )}

        {showArrow && (
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
        )}
      </div>
    </motion.div>
  );
}
