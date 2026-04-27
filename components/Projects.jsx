"use client";

import { AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import CaseStudyModal from "./CaseStudyModal";
import ProjectCard from "./ProjectCard";
import { categories, projects } from "../data/projects";

export default function Projects() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => active === "All" ? projects : projects.filter((project) => project.category === active), [active]);

  return (
    <section id="projects" className="bg-offwhite py-20 dark:bg-slate-950">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow">Featured Work</span>
            <h2 className="section-title">Featured Work & Demo Solutions</h2>
            <p className="section-copy">Explore practical demo solutions designed for real business use cases.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button key={category} type="button" onClick={() => setActive(category)} className={`rounded-full border px-4 py-2 text-sm font-black transition focus:outline-none focus:ring-4 focus:ring-cyan/20 ${active === category ? "border-transparent bg-gradient-to-r from-blue to-cyan text-white" : "border-slate-200 bg-white text-slate-600 hover:border-cyan dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"}`}>
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => <ProjectCard key={project.title} project={project} onOpen={setSelected} featured={index === 0 || index === 2} />)}
          </AnimatePresence>
        </div>
      </div>
      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
