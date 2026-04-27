"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { megaMenuGroups, siteConfig } from "../data/siteConfig";
import { openFloatingContact } from "./FloatingContact";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => {
    setOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "border-b border-slate-200/70 bg-white/86 shadow-sm backdrop-blur-xl dark:border-slate-800/70 dark:bg-navy/88" : "bg-transparent"}`}>
      <nav className="section-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3" onClick={closeMobile}>
          <Image src={siteConfig.logo} alt="StackSphere Logo" width={48} height={48} priority className="h-12 w-12 object-contain" />
          <span className="text-xl font-black tracking-tight text-slateText dark:text-white">StackSphere</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {siteConfig.navLinks.map((link) => (
            link.hasMegaMenu ? (
              <div key={link.label} className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
                <a href={link.href} className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 transition hover:text-blue dark:text-slate-300 dark:hover:text-cyan">
                  {link.label} <ChevronDown className={`h-4 w-4 transition ${megaOpen ? "rotate-180" : ""}`} />
                </a>
                <AnimatePresence>
                  {megaOpen && <MegaMenu />}
                </AnimatePresence>
              </div>
            ) : (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-blue dark:text-slate-300 dark:hover:text-cyan">
                {link.label}
              </a>
            )
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <button type="button" onClick={openFloatingContact} className="gradient-button px-5 py-2.5">Let’s Talk Business</button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-4 focus:ring-cyan/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div className={`section-shell overflow-hidden transition-all duration-300 lg:hidden ${open ? "max-h-[760px] pb-5" : "max-h-0"}`}>
        <div className="rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95">
          {siteConfig.navLinks.map((link) => (
            link.hasMegaMenu ? (
              <div key={link.label}>
                <button type="button" onClick={() => setMobileServicesOpen((value) => !value)} className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                  {link.label}
                  <ChevronDown className={`h-4 w-4 transition ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? "max-h-[520px]" : "max-h-0"}`}>
                  <div className="grid gap-3 px-3 pb-3">
                    {megaMenuGroups.map((group) => (
                      <div key={group.title} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-blue dark:text-cyan">{group.title}</p>
                        <div className="mt-2 grid gap-1">
                          {group.items.map((item) => (
                            <a key={item} href="#services" onClick={closeMobile} className="rounded-lg px-2 py-2 text-sm font-semibold text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-900">
                              {item}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <a key={link.href} href={link.href} onClick={closeMobile} className="block rounded-xl px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                {link.label}
              </a>
            )
          ))}
          <button type="button" onClick={() => { closeMobile(); openFloatingContact(); }} className="gradient-button mt-3 w-full">Let’s Talk Business</button>
        </div>
      </div>
    </header>
  );
}

function MegaMenu() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className="absolute left-1/2 top-9 w-[760px] -translate-x-1/2 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {megaMenuGroups.map((group) => (
          <div key={group.title} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-blue dark:text-cyan">{group.title}</p>
            <div className="mt-4 grid gap-2">
              {group.items.map((item) => (
                <a key={item} href="#services" className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-blue dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-cyan">
                  {item}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-navy px-5 py-4 text-white">
        <p className="text-sm font-bold">Need a custom plan for your business?</p>
        <button type="button" onClick={openFloatingContact} className="text-sm font-black text-cyan">Let’s Talk Business</button>
      </div>
    </motion.div>
  );
}
