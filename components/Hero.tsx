"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PointerEvent } from "react";

const letters = "SOFTFORM".split("");

export default function Hero() {
  const still = useReducedMotion();

  const stretch = (event: PointerEvent<HTMLHeadingElement>) => {
    if (still) return;
    event.currentTarget.querySelectorAll<HTMLElement>("[data-letter]").forEach((el) => {
      const box = el.getBoundingClientRect();
      const distance = Math.abs(event.clientX - box.left - box.width / 2);
      const pull = Math.max(0, 1 - distance / 160);
      el.style.transform = `scaleY(${1 + pull * 0.45})`;
      el.style.fontWeight = String(600 - Math.round(pull * 400));
    });
  };

  const release = (event: PointerEvent<HTMLHeadingElement>) => {
    event.currentTarget.querySelectorAll<HTMLElement>("[data-letter]").forEach((el) => {
      el.style.transform = "";
      el.style.fontWeight = "";
    });
  };

  return (
    <section className="flex items-center sm:gap-4 min-h-[60svh] py-16">
      <span aria-hidden className="h-px flex-1 bg-lilac" />
      <h1
        aria-label="Softform"
        onPointerMove={stretch}
        onPointerLeave={release}
        onPointerUp={release}
        onPointerCancel={release}
        className="flex touch-pan-y select-none justify-center py-8 text-[clamp(3rem,16vw,11rem)] font-semibold leading-none tracking-tighter"
      >
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            aria-hidden
            initial={{ opacity: 0, y: -80, rotate: -20 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: i * 0.07, type: "spring", bounce: 0.6 }}
          >
            <span
              data-letter
              className={`inline-block origin-bottom transition-all duration-300 ${i === 1 ? "text-lilac" : ""}`}
            >
              {letter}
            </span>
          </motion.span>
        ))}
      </h1>
      <span aria-hidden className="h-px flex-1 bg-lilac" />
    </section>
  );
}
