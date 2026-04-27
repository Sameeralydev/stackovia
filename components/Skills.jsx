"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CodeXml, Database, Rocket, Server, Settings2, Wrench } from "lucide-react";
import { useMemo, useState } from "react";
import { skillGroups, skillTabs } from "../data/skills";

const icons = { Frontend: CodeXml, Backend: Server, Database, Tools: Wrench, Deployment: Rocket };

export default function Skills() {
  const [active, setActive] = useState("All");
  const visibleGroups = useMemo(() => active === "All" ? skillGroups : skillGroups.filter((group) => group.title === active), [active]);

  return (
    <section id="skills" className="bg-offwhite py-20 dark:bg-slate-950">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow">Tech Stack</span>
            <h2 className="section-title">What's Inside Our Tech Stack?</h2>
            <p className="section-copy">A practical stack for building fast websites, admin systems, API-ready interfaces, and custom business applications.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {skillTabs.map((tab) => (
              <button key={tab} type="button" onClick={() => setActive(tab)} className={`rounded-full border px-4 py-2 text-sm font-black transition focus:outline-none focus:ring-4 focus:ring-cyan/20 ${active === tab ? "border-transparent bg-gradient-to-r from-blue to-cyan text-white" : "border-slate-200 bg-white text-slate-600 hover:border-cyan dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, groupIndex) => {
              const Icon = icons[group.title] || Settings2;
              return (
                <motion.article key={group.title} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }} transition={{ delay: groupIndex * 0.04 }} className="card p-6">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue to-cyan text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-black text-slateText dark:text-white">{group.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill, index) => (
                      <motion.span key={skill} animate={{ y: [0, index % 2 ? 3 : -3, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: index * 0.08 }} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
