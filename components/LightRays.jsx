"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function LightRays({
  count = 7,
  color = "rgba(6, 182, 212, 0.28)",
  blur = 36,
  opacity = 0.65,
  speed = 14,
  length = "70vh",
  className = "",
}) {
  const reduceMotion = useReducedMotion();
  const rays = Array.from({ length: count }, (_, index) => {
    const progress = count === 1 ? 0.5 : index / (count - 1);
    return {
      left: `${8 + progress * 84}%`,
      rotate: -28 + progress * 56,
      width: `${9 + (index % 3) * 2}vw`,
      delay: index * 0.45,
      duration: speed + (index % 3) * 1.8,
      y: index % 2 ? -18 : -8,
    };
  });

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute left-1/2 top-[-22%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan/20 blur-3xl" />
      <div className="absolute right-[-12%] top-[-12%] h-[28rem] w-[28rem] rounded-full bg-blue/20 blur-3xl" />
      {rays.map((ray, index) => (
        <motion.span
          key={`ray-${index}`}
          className="absolute top-[-10%] origin-top rounded-full"
          style={{
            left: ray.left,
            width: ray.width,
            height: length,
            rotate: `${ray.rotate}deg`,
            opacity,
            filter: `blur(${blur}px)`,
            background: `linear-gradient(180deg, ${color} 0%, rgba(37, 99, 235, 0.16) 42%, transparent 100%)`,
          }}
          animate={reduceMotion ? { opacity: opacity * 0.55 } : { opacity: [opacity * 0.45, opacity, opacity * 0.55], y: [ray.y, ray.y + 22, ray.y] }}
          transition={reduceMotion ? { duration: 0 } : { duration: ray.duration, delay: ray.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
