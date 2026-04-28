"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Layers3, Target, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { openFloatingContact } from "./FloatingContact";

function ProjectImageLightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="relative w-full max-w-6xl overflow-hidden rounded-[28px] border border-cyan/25 bg-slate-950/90 shadow-2xl shadow-cyan/20"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-900/90 text-white shadow-lg transition hover:scale-105 hover:border-cyan/40 hover:text-cyan focus:outline-none focus:ring-4 focus:ring-cyan/25"
            >
              <X size={20} />
            </button>
            <div className="relative aspect-[16/10] w-full min-h-[260px]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function GalleryPreview({ images, featured }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [heroImage, ...secondaryImages] = images;

  return (
    <>
      <div className={`rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-navy/80 ${featured ? "h-full min-h-[280px]" : ""}`}>
        <div className="mb-3 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>
        <div className={`${featured ? "h-[calc(100%-1.375rem)]" : "h-auto"} grid gap-3`}>
          <button
            type="button"
            onClick={() => setSelectedImage(heroImage)}
            className="group/image relative block min-h-[180px] overflow-hidden rounded-[1.15rem] border border-slate-300/70 bg-slate-900/90 shadow-[0_18px_45px_rgba(8,15,34,0.24)] transition duration-300 hover:scale-[1.01] hover:border-cyan/60 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.35),0_22px_50px_rgba(14,165,233,0.22)] focus:outline-none focus:ring-4 focus:ring-cyan/20 dark:border-slate-700/80"
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition duration-500 group-hover/image:scale-[1.04]"
              />
            </div>
          </button>
          <div className="grid gap-3 sm:grid-cols-3">
            {secondaryImages.map((image) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setSelectedImage(image)}
                className="group/image relative block min-h-[126px] overflow-hidden rounded-[1.05rem] border border-slate-300/70 bg-slate-900/90 shadow-[0_16px_38px_rgba(8,15,34,0.2)] transition duration-300 hover:scale-[1.02] hover:border-cyan/60 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.35),0_20px_42px_rgba(14,165,233,0.18)] focus:outline-none focus:ring-4 focus:ring-cyan/20 dark:border-slate-700/80"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 14vw"
                    className="object-cover transition duration-500 group-hover/image:scale-[1.05]"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <ProjectImageLightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </>
  );
}

function Preview({ type, featured, images }) {
  if (images?.length === 4) {
    return <GalleryPreview images={images} featured={featured} />;
  }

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
      <Preview type={project.preview} featured={featured} images={project.previewImages} />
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
