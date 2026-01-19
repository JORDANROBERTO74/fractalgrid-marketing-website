"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";
import { FadeInSection } from "@/components/animated/FadeInSection";
import { CounterAnimation } from "@/components/animated/CounterAnimation";
import { EmailCaptureForm } from "@/components/forms/EmailCaptureForm";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { InfiniteLogoScroll } from "@/components/sections/InfiniteLogoScroll";

export default function FractalGridLanding() {
  return (
    <div className="antialiased overflow-x-hidden bg-navy-900 text-white selection:bg-sage-200 selection:text-navy-900">
      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-0 overflow-hidden min-h-[90vh] flex flex-col justify-center">
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center mt-12 mb-32">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/10 text-xs font-semibold text-sage-200 border border-white/10 tracking-wide uppercase"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-sage-500 rounded-full"
              aria-hidden="true"
            />
            AI AGENT PLATFORM FOR IT TEAMS
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.1] font-display"
          >
            Enterprise AI Agents for <br /> 
            <span className="bg-gradient-to-r from-sage-300 via-sage-200 to-sage-500 bg-clip-text text-transparent">
              Every IT Moment
            </span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <EmailCaptureForm />
          </motion.div>
        </div>

        {/* Wave Background */}
        <div className="relative w-full mt-auto">
          <div className="absolute bottom-0 left-0 right-0 h-64 sm:h-80 w-full overflow-hidden">
            <div className="absolute bottom-0 left-[-10%] w-[120%] h-full bg-[#2a6f78] opacity-80 rounded-t-[50%] transform translate-y-1/3"></div>
            <div className="absolute bottom-0 left-[-5%] w-[110%] h-full bg-[#49a078] opacity-90 rounded-t-[40%] transform translate-y-1/2 scale-x-110"></div>
            <div className="absolute bottom-0 left-0 w-full h-full bg-sage-200/20 opacity-100 rounded-t-[100%] transform translate-y-2/3"></div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-navy-900 to-transparent"></div>
          </div>

          {/* Company Logos - Infinite Scroll */}
          <InfiniteLogoScroll />
        </div>
      </section>

      {/* Value Props Section */}
      <section id="solutions" className="py-24 bg-[#f8fcf8] text-navy-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Fully Agentic */}
            <FadeInSection delay={0.1}>
            <div className="light-glass-card rounded-3xl p-8 h-full flex flex-col relative overflow-hidden group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 bg-white border-none shadow-soft cursor-pointer">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-navy-900 mb-4 font-display">
                  Fully Agentic
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  FractalGrid&apos;s AI agents don&apos;t just understand intent—they
                  reason, decide, and take action using your business policies
                  to deliver end-to-end IT resolution.
                </p>
              </div>
              <div className="mt-auto flex justify-center py-6">
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 bg-red-50 rounded-full animate-pulse opacity-50"></div>
                  <div className="absolute inset-4 border border-red-200 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-red-400 text-3xl">
                      psychology
              </span>
            </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center">
                    <span className="material-symbols-outlined text-xs text-navy-900">
                      chat
              </span>
                  </div>
                  <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center">
                    <span className="material-symbols-outlined text-xs text-navy-900">
                      settings
                    </span>
                  </div>
                </div>
              </div>
            </div>
            </FadeInSection>

            {/* Trained on Your Data */}
            <FadeInSection delay={0.2}>
            <div className="light-glass-card rounded-3xl p-8 h-full flex flex-col relative overflow-hidden group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 bg-white border-none shadow-soft cursor-pointer">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-navy-900 mb-4 font-display">
                  Trained on Your Data
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  FractalGrid learns from your past tickets, logs, and
                  documentation to deliver accurate, personalized AI service from
                  day one.
                </p>
            </div>
              <div className="mt-auto flex justify-center py-6">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-purple-300 flex items-center justify-center relative">
                    <span className="material-symbols-outlined text-purple-500 text-3xl">
                      auto_awesome
                    </span>
                    <div className="absolute -right-6 top-0 w-8 h-8 bg-white rounded-lg shadow rotate-12 flex items-center justify-center text-[10px] text-slate-500">
                      PDF
              </div>
                    <div className="absolute -left-6 bottom-0 w-8 h-8 bg-white rounded-lg shadow -rotate-12 flex items-center justify-center text-[10px] text-slate-500">
                      Log
              </div>
              </div>
            </div>
          </div>
        </div>
            </FadeInSection>

            {/* Multi-Agent System */}
            <FadeInSection delay={0.3}>
            <div className="light-glass-card rounded-3xl p-8 h-full flex flex-col relative overflow-hidden group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 bg-white border-none shadow-soft cursor-pointer">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-navy-900 mb-4 font-display">
                  Multi-Agent System
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Deploy specialized AI agents that collaborate across your
                  infrastructure journey by identifying, solving, classifying, and
                  reporting.
            </p>
          </div>
              <div className="mt-auto flex justify-center py-6">
                <div className="grid grid-cols-2 gap-2 w-32">
                  <div className="aspect-square rounded-full border border-teal-200 bg-teal-50 flex items-center justify-center">
                    <span className="material-symbols-outlined text-teal-600">
                      hub
                    </span>
                </div>
                  <div className="aspect-square rounded-full border border-orange-200 bg-orange-50 flex items-center justify-center">
                    <span className="material-symbols-outlined text-orange-600">
                      security
                    </span>
                </div>
                  <div className="aspect-square rounded-full border border-blue-200 bg-blue-50 flex items-center justify-center">
                    <span className="material-symbols-outlined text-blue-600">
                      dns
                    </span>
                </div>
                  <div className="aspect-square rounded-full border border-indigo-200 bg-indigo-50 flex items-center justify-center">
                    <span className="material-symbols-outlined text-indigo-600">
                      analytics
                    </span>
                </div>
                </div>
              </div>
            </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section id="products" className="py-24 bg-navy-900 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white max-w-lg leading-tight font-display">
              Leading the market with unmatched results
            </h2>
            <div className="flex flex-col gap-4 max-w-md">
              <p className="text-slate-400 text-sm leading-relaxed">
                FractalGrid is the leading AI agent for IT support
                platform—recognized by G2 for ROI and customer satisfaction. Our
                AI Agents don&apos;t just automate, they deliver. Want to see for
                yourself?
              </p>
              <Button className="bg-white text-navy-900 font-bold py-3 px-6 rounded hover:bg-sage-200 transition-colors self-start">
                Read the 2025 Benchmark Report
              </Button>
          </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* ROI Card */}
            <FadeInSection delay={0.1}>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-navy-800 rounded-2xl p-8 border border-white/5 relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-0 right-0 p-32 bg-green-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
                ROI
              </h3>
              <div className="text-6xl font-bold text-sage-500 mb-2">
                <CounterAnimation end={15} suffix="x" />
                  </div>
              <p className="text-white font-medium mb-8">
                Average return on investment
              </p>
              <div className="mt-auto h-24 flex items-end gap-2">
                <div className="w-1/5 bg-sage-500/20 h-[30%] rounded-t-sm"></div>
                <div className="w-1/5 bg-sage-500/40 h-[50%] rounded-t-sm"></div>
                <div className="w-1/5 bg-sage-500/60 h-[40%] rounded-t-sm"></div>
                <div className="w-1/5 bg-sage-500/80 h-[70%] rounded-t-sm"></div>
                <div className="w-1/5 bg-sage-500 h-[90%] rounded-t-sm"></div>
          </div>
            </motion.div>
            </FadeInSection>

            {/* Response Time Card */}
            <FadeInSection delay={0.2}>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-navy-800 rounded-2xl p-8 border border-white/5 relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-0 right-0 p-32 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
                Decreased Response Time
              </h3>
              <div className="text-6xl font-bold text-sage-200 mb-2">
                <CounterAnimation end={55} suffix="%" />
              </div>
              <p className="text-white font-medium mb-8">
                Average reduction in first response time
              </p>
              <div className="mt-auto h-24 flex items-center justify-center relative">
                <div className="absolute w-24 h-24 rounded-full border-4 border-navy-700"></div>
                <div className="absolute w-16 h-16 rounded-full border-4 border-sage-500/50 border-r-transparent rotate-45"></div>
                <div className="absolute w-8 h-8 rounded-full bg-sage-500"></div>
          </div>
            </motion.div>
            </FadeInSection>

            {/* Resolution Rate Card */}
            <FadeInSection delay={0.3}>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-navy-800 rounded-2xl p-8 border border-white/5 relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-0 right-0 p-32 bg-purple-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
                Resolution Rate
              </h3>
              <div className="text-6xl font-bold text-accent-purple mb-2">
                <CounterAnimation end={98} suffix="%" />
                </div>
              <p className="text-white font-medium mb-8">Resolution rate</p>
              <div className="mt-auto h-24 flex items-center justify-center relative">
                {/* Gauge/Medidor circular con gráfico de barras */}
                <div className="relative w-40 h-full flex items-center justify-center">
                  {/* Gráfico de barras ascendente animado */}
                  <div className="flex items-end gap-1.5 h-20">
                    {[0.6, 0.75, 0.9, 0.85, 0.95, 0.98].map((height, index) => (
                      <motion.div
                        key={index}
                        initial={{ height: 0 }}
                        animate={{ height: `${height * 100}%` }}
                        transition={{
                          duration: 1,
                          delay: index * 0.1,
                          ease: "easeOut",
                        }}
                        className="w-3 bg-gradient-to-t from-accent-purple/60 to-accent-purple rounded-t-sm"
                        style={{ minHeight: "4px" }}
                      />
                    ))}
                  </div>
                  
                  {/* Checkmark flotante */}
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -top-1 -right-1 w-7 h-7 bg-accent-purple rounded-full flex items-center justify-center shadow-lg shadow-accent-purple/50"
                  >
                    <span className="material-symbols-outlined text-white text-xs">
                      check
                    </span>
                  </motion.div>
                  
                  {/* Partículas de éxito */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        y: [0, -15, -30],
                        opacity: [0.8, 0.4, 0],
                        scale: [0.5, 1, 1.2],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.6,
                        ease: "easeOut",
                      }}
                      className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-accent-purple rounded-full"
                      style={{
                        left: `${50 + (i - 1) * 15}%`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section id="agents" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-4">
            FRACTALGRID MULTI-AGENT SYSTEM
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6 max-w-3xl mx-auto font-display">
            AI agents for smarter IT automation
            </h2>
          <p className="text-slate-600 mb-12">
            Take a sneak peek behind the scenes with our interactive demo.
          </p>
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
            <Image
              alt="Dashboard Preview"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHJegiT6w0laxVdLOZWTdb31WAxK5Ih-IKPgCKJVfztsnlvy2yz6LRqsDrT1c0jJUcjyFaz0ON64Vjm6aFsttCrZTqR3Io5BI1veZ8LabR5HJT3P-Zc_Rqjve5Zfp5y7Zz2YlCqZty_jRAvX_r26FtneC8n6UfIfccr_VvdznrfKyzB_mvj8zZe-923EEHsYYDA-R9vAsWT0HP1zwNZLVQ-9_6PhVgpmEohfakoFeCmjN6Yk2aoi981j7OlH1CzNWn22T2GeiGuA"
              fill
              className="object-cover filter brightness-75 group-hover:brightness-50 transition-all duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-sage-200 rounded-full flex items-center justify-center shadow-glow transition-transform transform group-hover:scale-110">
                <span className="material-symbols-outlined text-navy-900 text-4xl fill-current">
                  play_arrow
                </span>
          </div>
                  </div>
          </div>
        </div>
      </section>

      {/* Multi-Agent System Section */}
      <section id="resources" className="py-24 bg-[#f8fcf8] overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeInSection>
          <div className="text-center mb-20">
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-4">
              OUR MULTI-AGENT SYSTEM
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-8 font-display">
              From insights to resolution—AI{" "}
              <br className="hidden md:block" /> agents that do it all
            </h2>
            <Button className="bg-navy-900 text-white font-bold py-3 px-8 rounded hover:bg-navy-800 transition-all hover:shadow-lg" aria-label="View our platform">
              Our Platform
            </Button>
          </div>
          </FadeInSection>
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Chat Preview */}
            <div className="w-full lg:w-1/2 relative">
              <div className="relative rounded-2xl bg-white shadow-2xl border border-slate-100 p-2 overflow-hidden transform lg:sticky lg:top-32">
                <div className="bg-slate-50 rounded-xl overflow-hidden">
                  <div className="h-12 bg-white border-b border-slate-100 flex items-center px-4 justify-between">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                    <div className="h-2 w-20 bg-slate-200 rounded"></div>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                        AI
                  </div>
                      <div className="bg-white p-4 rounded-lg rounded-tl-none shadow-sm border border-slate-100 max-w-xs">
                        <p className="text-xs font-bold text-navy-900 mb-1">
                          Create Autoflow Policy
                        </p>
                        <p className="text-xs text-slate-500 mb-2">
                          Based on your logs, we have identified gaps in your
                          workflows.
                        </p>
                        <div className="space-y-1 mb-3">
                          <div className="flex justify-between text-[10px] text-slate-600">
                            <span>Increase in tickets</span>
                            <span className="font-bold">3,144</span>
          </div>
                          <div className="flex justify-between text-[10px] text-slate-600">
                            <span>Potential Savings</span>
                            <span className="font-bold text-green-600">
                              $66,420
                            </span>
        </div>
                        </div>
                        <button className="w-full py-1.5 bg-purple-600 text-white text-[10px] font-bold rounded">
                          Create with Autoflows
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-4 justify-end">
                      <div className="bg-navy-900 p-4 rounded-lg rounded-tr-none shadow-sm text-white max-w-xs">
                        <p className="text-xs">
                          Policy deployed to production. Monitoring active.
            </p>
          </div>
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold">
                        JD
                </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="w-full lg:w-1/2 space-y-16 lg:pt-12">
              {/* AI-Surfaced Insights */}
              <FadeInSection delay={0.2}>
              <div className="relative pl-8 border-l-2 border-sage-500">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-sage-500"></div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-sage-500">
                    auto_awesome
                  </span>
                  <h3 className="text-2xl font-bold text-navy-900 font-display">
                    AI-Surfaced Insights
                  </h3>
                </div>
                <p className="text-slate-600 mb-6">
                  Fix gaps before they become problems. Uncover insights from all
                  support interactions, detect knowledge gaps, and receive
                  actionable recommendations.
                </p>
                <Button className="px-6 py-2 rounded border border-slate-300 text-navy-900 font-semibold text-sm hover:border-navy-900 transition-all bg-transparent hover:bg-white hover:shadow-md" aria-label="Learn more about AI-Surfaced Insights">
                  Learn More
                </Button>
              </div>
              </FadeInSection>

              {/* Omnichannel Agent */}
              <FadeInSection delay={0.3}>
              <div className="relative pl-8 border-l-2 border-slate-200 hover:border-sage-500 transition-colors group">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-slate-400 group-hover:text-navy-900 transition-colors font-display">
                    Omnichannel Agent
                  </h3>
                </div>
                <p className="text-slate-500 group-hover:text-slate-600 mb-6 transition-colors">
                  Deliver personalized, human-like, 24/7 IT support across chat,
                  email, Slack, and Jira—all from one platform.
                </p>
                <Button className="px-6 py-2 rounded border border-slate-200 text-slate-400 font-semibold text-sm group-hover:border-navy-900 group-hover:text-navy-900 transition-all bg-transparent hover:bg-white hover:shadow-md" aria-label="Learn more about Omnichannel Agent">
                  Learn More
                </Button>
              </div>
              </FadeInSection>

              {/* Smarter Ticket Classification */}
              <FadeInSection delay={0.4}>
              <div className="relative pl-8 border-l-2 border-slate-200 hover:border-sage-500 transition-colors group">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-slate-400 group-hover:text-navy-900 transition-colors font-display">
                    Smarter Ticket Classification
                  </h3>
                </div>
                <p className="text-slate-500 group-hover:text-slate-600 mb-6 transition-colors">
                  Enhance ticket classification with pre-built or custom models
                  to add context, prioritize cases, and tag tickets
                  automatically.
                </p>
                <Button className="px-6 py-2 rounded border border-slate-200 text-slate-400 font-semibold text-sm group-hover:border-navy-900 group-hover:text-navy-900 transition-all bg-transparent hover:bg-white hover:shadow-md" aria-label="Learn more about Smarter Ticket Classification">
                  Learn More
                </Button>
              </div>
              </FadeInSection>

              {/* Agentic AI Copilot */}
              <FadeInSection delay={0.5}>
              <div className="relative pl-8 border-l-2 border-slate-200 hover:border-sage-500 transition-colors group">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-slate-400 group-hover:text-navy-900 transition-colors font-display">
                    Agentic AI Copilot
                  </h3>
                </div>
                <p className="text-slate-500 group-hover:text-slate-600 mb-6 transition-colors">
                  Empower human agents with an AI copilot. Give agents real-time
                  insights, next steps, and intelligent responses.
                </p>
                <Button className="px-6 py-2 rounded border border-slate-200 text-slate-400 font-semibold text-sm group-hover:border-navy-900 group-hover:text-navy-900 transition-all bg-transparent hover:bg-white hover:shadow-md" aria-label="Learn more about Agentic AI Copilot">
                  Learn More
                </Button>
              </div>
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Success Stories */}
      <section id="pricing" className="py-24 bg-navy-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 font-display">
            Read customer success stories
            </h2>
          </FadeInSection>
          <FadeInSection delay={0.2}>
          <div className="bg-navy-800 rounded-3xl p-8 md:p-12 border border-white/5 flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-1/3 flex flex-col">
              <div className="bg-white rounded-2xl aspect-square flex items-center justify-center p-8 mb-6">
                <div className="flex items-center gap-2 text-navy-900 text-3xl font-bold tracking-tighter">
                  <span className="material-symbols-outlined text-4xl text-green-500">
                    change_history
                  </span>
                  Upwork
          </div>
                </div>
              <div className="flex gap-4">
                <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition">
                  <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
                </div>
                </div>
            <div className="w-full md:w-2/3 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl md:text-3xl font-medium text-white mb-6 font-display">
                  Upwork Reduces Time to Resolution by 50% with FractalGrid
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-2xl">
                  &quot;We were working with a different company before. They don&apos;t
                  brand themselves as an AI product because they work
                  differently—I had to train every workflow myself. We had
                  thousands of workflows built that were often duplicated. It
                  became a big monster that was too complicated to manage.&quot;
                </p>
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8 mb-8">
                  <div>
                    <p className="text-white font-bold">Alix Perez</p>
                    <p className="text-slate-500 text-xs">
                      Project Manager for Chatbot & Help Center Products
                    </p>
                  </div>
                <Button className="px-6 py-2 rounded border border-white/30 text-white text-sm hover:bg-white/10 transition-all bg-transparent hover:shadow-lg" aria-label="Read Upwork case study">
                  Read Case Study
                </Button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-4xl font-bold text-sage-200 mb-1">
                    <CounterAnimation end={90} suffix="%" />
                  </div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                    Accuracy & Coverage in classifying tickets
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-sage-200 mb-1">
                    <CounterAnimation end={50} suffix="%" />
                  </div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                    Reduction in time to resolution
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-sage-200 mb-1">
                    <CounterAnimation end={65} suffix="%" />
                  </div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                    Average self-serve rate
                  </p>
                </div>
              </div>
            </div>
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Solutions Section */}
      <SolutionsSection />

      {/* Trusted Brands */}
      <section className="py-24 bg-navy-900 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
            Trusted by brands delivering <br /> exceptional service
          </h2>
                </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white rounded px-8 py-4 w-40 flex items-center justify-center opacity-90">
              <span className="text-navy-900 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-green-500">
                  change_history
                </span>
                Upwork
              </span>
            </div>
            <div className="bg-white rounded px-8 py-4 w-40 flex items-center justify-center opacity-90">
              <span className="text-navy-900 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined">change_history</span>
                VIOME
              </span>
            </div>
            <div className="bg-white rounded px-8 py-4 w-40 flex items-center justify-center opacity-90">
              <span className="text-navy-900 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined">check_circle</span>
                Wordpress
              </span>
            </div>
            <div className="bg-white rounded px-8 py-4 w-40 flex items-center justify-center opacity-90">
              <span className="text-navy-900 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined">bolt</span>
                Active
              </span>
            </div>
            <div className="bg-white rounded px-8 py-4 w-40 flex items-center justify-center opacity-90">
              <span className="text-navy-900 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined">sailing</span>
                Corsair
              </span>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-16">
          <div className="bg-[#8cae98] rounded-none p-12 relative">
            <p className="text-navy-900 text-xl md:text-2xl font-medium leading-relaxed max-w-4xl">
              &quot;What has made FractalGrid resonate with customers is software
              that plugs into a company&apos;s sales and customer service software to
              learn how past issues were resolved and better predict what an
              individual ticket might be about.&quot;
            </p>
            <div className="flex justify-between items-center mt-8 border-t border-navy-900/10 pt-6">
              <span className="text-navy-900 font-bold text-sm">Forbes</span>
              <div className="flex items-center gap-2 text-navy-900 text-sm font-medium cursor-pointer">
                This Startup Raised $17 Million to Take On Customer Service
                With AI{" "}
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 pt-16 pb-8 text-white relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
      {/* CTA Section */}
          <FadeInSection>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-r from-sage-300 to-sage-200 rounded-3xl p-12 flex flex-col md:flex-row justify-between items-center relative overflow-hidden mb-24"
          >
            <div className="relative z-10 max-w-xl">
              <h2 className="text-3xl font-bold text-navy-900 mb-4 font-display">
                Support that&apos;s faster, smarter, and more human
              </h2>
              <p className="text-navy-800 mb-8">
                Free your team to focus on high-value customer conversations
                that build lasting customer relationships.
              </p>
              <Button className="bg-navy-900 text-white font-bold py-3 px-8 rounded shadow-lg hover:bg-navy-800 transition-all hover:scale-105" aria-label="Request a product demo">
                Request a Demo
              </Button>
        </div>
            <div className="relative z-10 mt-8 md:mt-0 w-full md:w-auto">
              <p className="text-navy-900 font-bold mb-4">Still deciding?</p>
              <ul className="space-y-3">
                <li className="flex items-center justify-between gap-4 text-sm text-navy-800 border-b border-navy-900/10 pb-2 cursor-pointer hover:pl-2 transition-all">
                  Explore how support teams succeed with FractalGrid{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </li>
                <li className="flex items-center justify-between gap-4 text-sm text-navy-800 border-b border-navy-900/10 pb-2 cursor-pointer hover:pl-2 transition-all">
                  Learn how FractalGrid&apos;s multi-agent system works{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </li>
                <li className="flex items-center justify-between gap-4 text-sm text-navy-800 pb-2 cursor-pointer hover:pl-2 transition-all">
                  See how FractalGrid started and where we&apos;re headed{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
          </FadeInSection>

          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-t border-white/10 pt-16">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-2xl">
                  deployed_code
                </span>
                <span className="text-xl font-bold font-display">
                  FractalGrid
                </span>
              </div>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-8 h-8 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition"
                >
                  <span className="text-xs">FB</span>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition"
                >
                  <span className="text-xs">X</span>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition"
                >
                  <span className="text-xs">IN</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
                Industries
              </h4>
              <ul className="space-y-4 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-white transition">
                    SaaS
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Ecommerce
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Fintech
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Mobile Apps
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Healthcare
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Education
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
                Product
              </h4>
              <ul className="space-y-4 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Platform
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    AI Surfaced Insights
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Omnichannel AI Agent
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Smarter Ticket Classification
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Agentic AI Copilot
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
                Company
              </h4>
              <ul className="space-y-4 text-sm text-slate-300">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div className="bg-navy-800 p-6 rounded-xl self-start">
              <h4 className="text-lg font-bold mb-4">Join our team</h4>
              <Button className="w-full py-2 bg-white text-navy-900 font-bold rounded text-sm hover:bg-sage-200 transition">
                We&apos;re Hiring
              </Button>
          </div>
          </div>

          {/* Footer Bottom */}
          <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <div className="flex gap-4 mb-4 md:mb-0">
              <a href="#" className="hover:text-white">
                Compliance
              </a>
              <a href="#" className="hover:text-white">
                Cookie Declaration
              </a>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white">
                Terms
              </a>
        </div>
            <p>FractalGrid © All Rights Reserved</p>
          </div>
        </div>

        {/* Chat Button */}
        <div className="fixed bottom-8 right-8 z-50">
          <button className="w-14 h-14 bg-navy-700 hover:bg-navy-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all">
            <span className="material-symbols-outlined">chat</span>
      </button>
        </div>
      </footer>
    </div>
  );
}
