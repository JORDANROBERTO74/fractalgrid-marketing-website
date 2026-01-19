"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FadeInSection } from "@/components/animated/FadeInSection";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowRight, ChevronRight } from "lucide-react";

const solutions = [
  {
    id: "support-agents",
    category: "ROLE",
    title: "Support Agents",
    description:
      "Resolve issues faster and deliver the kind of support customers remember—for all the right reasons.",
    image: "/images/photo-1556761175-4b46a572b786.webp",
    link: "#",
  },
  {
    id: "saas",
    category: "INDUSTRY",
    title: "SaaS",
    description:
      "Enhance customer satisfaction by resolving issues instantly and scale effortlessly with AI agents built for the fast-paced world of SaaS.",
    image: "/images/photo-1522071820081-009f0129c71c.webp",
    link: "#",
  },
  {
    id: "helpdesk",
    category: "INTEGRATION",
    title: "Helpdesk",
    description:
      "Integrate FractalGrid with leading helpdesks to empower your customer service team, lower costs, and improve key support metrics.",
    image: "/images/photo-1551288049-bebda4e38f71.webp",
    link: "#",
  },
  {
    id: "operations",
    category: "ROLE",
    title: "Operations",
    description:
      "Streamline processes, reduce ticket volume, and optimize support operations with AI built for scale.",
    image: "/images/photo-1586528116311-ad8dd3c8310d.webp",
    link: "#",
  },
  {
    id: "ecommerce",
    category: "INDUSTRY",
    title: "Ecommerce and Retail",
    description:
      "Deliver faster resolutions, reduce returns, and create happier customers with a team of AI agents.",
    image: "/images/photo-1556740758-90de374c12ad.webp",
    link: "#",
  },
];

export function SolutionsSection() {
  const [activeId, setActiveId] = useState(solutions[0].id);

  const activeSolution = solutions.find((s) => s.id === activeId) || solutions[0];

  return (
    <section id="solutions-filter" className="py-24 bg-navy-900 text-white relative overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Header & Dynamic Image */}
          <div className="flex flex-col gap-8">
            <FadeInSection>
              <div className="mb-8">
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
                  SOLUTIONS BY ROLE & INDUSTRY
                </p>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-display">
                  Scalable enterprise AI agents for support teams
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  FractalGrid helps enterprise support teams deliver faster resolutions,
                  empower agents, and create exceptional customer experiences—
                  whether you operate globally or regionally.
                </p>
                <Button className="bg-white text-navy-900 font-bold py-2 px-6 rounded hover:bg-sage-200 transition-colors">
                  View All Solutions
                </Button>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <div className="relative aspect-square w-full max-w-md rounded-3xl overflow-hidden bg-navy-800 border border-white/10 shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSolution.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeSolution.image}
                      alt={activeSolution.title}
                      fill
                      className="object-cover"
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
                    
                    {/* Floating Badge (Example) */}
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-lg max-w-[200px]"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-xs font-bold text-white">Auto-resolved</span>
                      </div>
                      <div className="text-2xl font-bold text-white">8,002</div>
                      <div className="text-xs text-slate-300">Volume processed</div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </FadeInSection>
          </div>

          {/* Right Column: Accordion List */}
          <div className="flex flex-col justify-center">
            <FadeInSection delay={0.3} direction="left">
              <div className="flex flex-col divide-y divide-white/10">
                {solutions.map((solution) => (
                  <div
                    key={solution.id}
                    className="py-6 first:pt-0 last:pb-0"
                  >
                    <button
                      onClick={() => setActiveId(solution.id)}
                      className="w-full text-left group focus:outline-none"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold tracking-wider text-slate-500 uppercase group-hover:text-sage-200 transition-colors">
                          {solution.category}
                        </span>
                        <ChevronRight 
                          className={cn(
                            "w-5 h-5 text-slate-500 transition-transform duration-300",
                            activeId === solution.id ? "rotate-90 text-sage-200" : "group-hover:text-white"
                          )} 
                        />
                      </div>
                      <h3 className={cn(
                        "text-2xl font-bold transition-colors duration-300 mb-2 font-display",
                        activeId === solution.id ? "text-white" : "text-slate-400 group-hover:text-white"
                      )}>
                        {solution.title}
                      </h3>
                      
                      <AnimatePresence>
                        {activeId === solution.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <p className="text-slate-400 text-sm leading-relaxed mb-4">
                              {solution.description}
                            </p>
                            <div className="flex items-center gap-2 text-sage-200 font-bold text-sm cursor-pointer hover:text-sage-100 transition-colors">
                              Learn More <ArrowRight className="w-4 h-4" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>

        </div>
      </div>
    </section>
  );
}
