"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers3, Target } from "lucide-react";
import { openFloatingContact } from "./FloatingContact";

function Preview({ type, featured }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-navy/80 ${featured ? "h-full min-h-[280px]" : ""}`}>
      <div className="mb-3 flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
      </div>
      <div className={`${featured ? "h-[calc(100%-1.375rem)]" : "h-44"} grid gap-3`}>
        {type === "dashboard" ? (
          <>
            <div className="grid grid-cols-3 gap-2">{[1, 2, 3].map((n) => <span key={n} className="rounded-xl bg-gradient-to-r from-blue/80 to-cyan/70" />)}</div>
            <div className="grid grid-cols-[1fr_0.7fr] gap-2"><span className="rounded-xl bg-white dark:bg-slate-800" /><span className="rounded-xl bg-slate-200 dark:bg-slate-700" /></div>
            <div className="rounded-xl bg-white dark:bg-slate-800" />
          </>
        ) : type === "shop" ? (
          <div className="grid grid-cols-3 gap-2">{[1, 2, 3, 4, 5, 6].map((n) => <span key={n} className="rounded-xl bg-white p-2 shadow-sm dark:bg-slate-800"><i className="block h-16 rounded-lg bg-gradient-to-br from-blue/20 to-cyan/30" /></span>)}</div>
        ) : (
          <>
            <div className="rounded-xl bg-gradient-to-r from-blue to-cyan" />
            <div className="grid grid-cols-3 gap-2">{[1, 2, 3].map((n) => <span key={n} className="rounded-xl bg-white dark:bg-slate-800" />)}</div>
            <div className="rounded-xl bg-slate-200 dark:bg-slate-700" />
          </>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onOpen, featured = false }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      className={`group card relative overflow-hidden p-5 [transform-style:preserve-3d] hover:-translate-y-2 hover:rotate-x-[1deg] hover:rotate-y-[-1deg] hover:border-cyan/60 hover:shadow-glow ${featured ? "lg:col-span-6 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:gap-6" : "lg:col-span-3"}`}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-cyan/10 blur-3xl opacity-0 transition group-hover:opacity-100" />
      <Preview type={project.preview} featured={featured} />
      <div className={featured ? "mt-5 lg:mt-0" : "mt-5"}>
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-blue/10 px-3 py-1 text-xs font-black text-blue dark:bg-cyan/10 dark:text-cyan">{project.category}</span>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{project.timeline}</span>
        </div>
        <h3 className={`${featured ? "text-3xl" : "text-2xl"} font-heading mt-4 font-black leading-[1.15] text-slateText dark:text-white`}>{project.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="mb-2 flex items-center gap-2 text-sm font-black text-slateText dark:text-white"><Target size={15} /> Problem solved</p>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{project.problem}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="mb-2 flex items-center gap-2 text-sm font-black text-slateText dark:text-white"><Layers3 size={15} /> Best for</p>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{project.bestFor}</p>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-sm font-black text-slateText dark:text-white">Key modules</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.features.slice(0, featured ? 6 : 4).map((feature) => <span key={feature} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300">{feature}</span>)}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => <span key={tech} className="rounded-full bg-blue/10 px-3 py-1 text-xs font-bold text-blue dark:bg-cyan/10 dark:text-cyan">{tech}</span>)}
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => onOpen(project)} className="gradient-button flex-1 px-4 py-2.5">View Case Study</button>
          <button type="button" onClick={openFloatingContact} className="ghost-button flex-1 px-4 py-2.5">Request Similar Project <ArrowRight className="ml-2 h-4 w-4" /></button>
        </div>
      </div>
    </motion.article>
  );
}
