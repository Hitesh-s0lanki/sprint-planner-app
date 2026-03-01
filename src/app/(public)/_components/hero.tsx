"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Rocket } from "lucide-react";
import { useRouter } from "next/navigation";
import { ShiningBadge } from "@/components/shining-badge";
import ProductShowcase from "./product-showcase";

const Hero = () => {
  const router = useRouter();

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center pb-20 md:pt-32 md:pb-32 overflow-hidden ">
      <div className="container relative z-10 flex flex-col items-center gap-10 px-6 mx-auto text-center max-w-6xl">
        {/* Badge */}
        <ShiningBadge
          icon={<Sparkles className=" size-4 fill-white" />}
          primaryText="SprintPlanner 1.2"
          secondaryText="Start your venture today"
          showArrow
          onClick={() => router.push("/ideas")}
        />

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="max-w-4xl mx-auto space-y-6"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-slate-900 leading-[1.05]">
            Stop endless planning. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-600 to-purple-600">
              Start executing today.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium tracking-tight">
            The opinionated venture OS that turns your raw ideas into a
            structured, executable sprint. Build, validate, and ship faster with
            zero overhead.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mt-4"
        >
          <Button
            size="lg"
            variant="premium"
            className="rounded-full px-8 py-1 h-9"
            onClick={() => router.push("/ideas")}
          >
            Start your first venture
            <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-1 h-9 bg-white"
            onClick={() => {
              const element = document.getElementById("problem-solution");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Rocket className="w-5 h-5 text-indigo-500 mr-2 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            See how it works
          </Button>
        </motion.div>

        {/* Interactive Stages Showcase Component */}
        <ProductShowcase />
      </div>
    </section>
  );
};

export default Hero;
