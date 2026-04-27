"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, CheckCircle2, Code2, Sparkles } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "../data/siteConfig";
import { openFloatingContact } from "./FloatingContact";
import LightRays from "./LightRays";

const chips = ["Next.js", "React", "Laravel", "ERP", "Dashboards", "E-commerce", "REST APIs"];
const trustBadges = ["Custom Code", "Fast Delivery", "Scalable UI", "API Ready"];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] overflow-hidden bg-[#0B1220] lg:min-h-screen">
      <LightRays
        count={8}
        color="rgba(6, 182, 212, 0.28)"
        blur={40}
        opacity={0.7}
        speed={15}
        length="75vh"
        className="absolute inset-0"
      />
      <div className="absolute inset-0 bg-[#0B1220]/55" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1220] via-[#0B1220]/80 to-[#2563EB]/25" />
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute bottom-20 left-8 h-64 w-64 rounded-full bg-cyan/15 blur-3xl" />

      <div className="section-shell relative z-10 grid min-h-[90vh] items-center gap-14 pb-20 pt-32 lg:min-h-screen lg:grid-cols-[1.02fr_0.98fr] lg:pt-40">
        <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="mb-5 inline-flex items-center rounded-full border border-cyan/30 bg-white/10 px-4 py-2 text-sm font-bold text-cyan shadow-sm backdrop-blur">
            <Sparkles className="mr-2 h-4 w-4" /> Premium software development agency
          </span>
          <h1 className="max-w-5xl text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-7xl">
            Engineering Digital Products That Help <span className="bg-gradient-to-r from-cyan to-blue bg-clip-text text-transparent">Businesses Scale</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
            StackSphere builds custom websites, dashboards, ERP systems, school platforms, e-commerce stores, and full-stack web applications with clean code, modern UI, and scalable architecture.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={openFloatingContact} className="gradient-button">Let&apos;s Talk Business <ArrowRight className="ml-2 h-4 w-4" /></button>
            <a href="#projects" className="ghost-button border-white/20 bg-white/10 text-white backdrop-blur hover:text-cyan">Explore Our Work</a>
          </div>
          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={badge}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + index * 0.06 }}
                className="rounded-2xl border border-white/15 bg-white/10 p-4 text-sm font-black text-white shadow-sm backdrop-blur"
              >
                <CheckCircle2 className="mb-2 h-4 w-4 text-cyan" />
                {badge}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute -right-8 top-10 h-44 w-44 rounded-full bg-cyan/25 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/40 bg-white/70 p-4 shadow-glow backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/75">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-navy p-5 text-white shadow-2xl">
              <div className="absolute inset-0 opacity-20 grid-bg" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Image src={siteConfig.logo} alt="StackSphere Logo" width={42} height={42} className="h-11 w-11 object-contain" />
                  <div>
                    <p className="text-sm font-black">StackSphere Build System</p>
                    <p className="text-xs text-slate-400">Strategy, UI, code, delivery</p>
                  </div>
                </div>
                <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-black text-cyan">Live Ready</span>
              </div>

              <div className="relative mt-6 grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-bold">Operations Dashboard</p>
                    <BarChart3 className="h-5 w-5 text-cyan" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {["Sales", "Stock", "Leads"].map((item, index) => (
                      <div key={item} className="rounded-xl bg-white/10 p-3">
                        <p className="text-[10px] text-slate-400">{item}</p>
                        <p className="mt-2 text-lg font-black">{index === 0 ? "28K" : index === 1 ? "430" : "76"}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex h-24 items-end gap-2 rounded-xl bg-white/5 p-3">
                    {[45, 68, 52, 88, 72, 95, 80].map((height, index) => (
                      <span key={height + index} className="flex-1 rounded-t-lg bg-gradient-to-t from-blue to-cyan" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </motion.div>

                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold text-slate-300"><Code2 className="h-4 w-4 text-cyan" /> API-ready code</div>
                  <div className="space-y-2 font-mono text-[11px] leading-5 text-slate-300">
                    <p><span className="text-cyan">const</span> product = buildCustomApp();</p>
                    <p><span className="text-blue-300">modules</span>: [&quot;ERP&quot;, &quot;Dashboard&quot;]</p>
                    <p><span className="text-cyan">deploy</span>(&quot;fast&quot;, &quot;scalable&quot;);</p>
                  </div>
                  <div className="mt-4 rounded-xl border border-cyan/20 bg-cyan/10 p-3">
                    <p className="text-xs font-bold text-cyan">Mini analytics</p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <span className="rounded-lg bg-white/10 px-2 py-2 text-xs">SEO-ready</span>
                      <span className="rounded-lg bg-white/10 px-2 py-2 text-xs">Mobile-first</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {chips.map((chip, index) => (
                  <motion.span key={chip} animate={{ y: [0, index % 2 ? 3 : -3, 0] }} transition={{ duration: 4 + index * 0.15, repeat: Infinity, ease: "easeInOut" }} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200">
                    {chip}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
