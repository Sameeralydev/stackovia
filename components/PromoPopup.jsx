"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import frontAddImage from "../stackoviaadd.png";

const STORAGE_KEY = "stackovia-promo-popup-closed";

export default function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEligible, setIsEligible] = useState(false);

  useEffect(() => {
    const alreadyClosed = window.sessionStorage.getItem(STORAGE_KEY);
    if (alreadyClosed) {
      return undefined;
    }

    setIsEligible(true);
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const closePopup = () => {
    setIsOpen(false);
    if (isEligible) {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/65 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={closePopup}
          role="dialog"
          aria-modal="true"
          aria-label="Promotional popup"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onMouseDown={(event) => event.stopPropagation()}
            className="relative w-[92%] max-w-[850px] overflow-hidden rounded-[28px] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close promotional popup"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan/25"
            >
              <X size={20} />
            </button>
            <Image
              src={frontAddImage}
              alt="Stackovia promotional offer"
              width={1200}
              height={900}
              className="h-auto w-full object-contain"
              priority
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
