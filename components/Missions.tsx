"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Photo from "./Photo";

const slides = [
  { label: "Our mission", title: "Coach every body", text: "Clear guidance at your own pace, with room to recover." },
  { label: "Our vision", title: "Movement for life", text: "A neighbourhood where moving well is part of every week." },
];

export default function Missions() {
  const [index, setIndex] = useState(0);

  return (
    <section>
      <div className="mb-3 flex justify-between text-[10px] font-semibold uppercase sm:text-xs">
        <a href="#studio">Studios</a>
        <a href="#schedule">Trainers</a>
        <a href="#contact">Rules</a>
        <a href="#membership">Promotions</a>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
      <Photo src="/images/mission.jpg" label="Soft pink and blue clouds" className="aspect-[9/10] md:aspect-auto md:min-h-[30rem]" />
      <div className="flex min-h-[20rem] flex-col items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_100%_0%,#c9c6ee,transparent_60%),radial-gradient(circle_at_0%_100%,#c9e9f5,transparent_55%),linear-gradient(150deg,#fddcf5,#f3e6fb)] p-8 text-center">
        <div className="mb-8 flex rounded-full border border-ink p-1">
          {slides.map((slide, i) => (
            <button
              key={slide.label}
              onClick={() => setIndex(i)}
              aria-pressed={index === i}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${index === i ? "text-paper" : ""}`}
            >
              {index === i && (
                <motion.span
                  layoutId="purpose"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative">{slide.label}</span>
            </button>
          ))}
        </div>
        <div className="grid" aria-live="polite">
          {slides.map((slide, i) => (
            <motion.div
              key={slide.label}
              aria-hidden={index !== i}
              initial={false}
              animate={{ opacity: index === i ? 1 : 0, y: index === i ? 0 : 12 }}
              transition={{ duration: 0.45, delay: index === i ? 0.15 : 0, ease: "easeOut" }}
              className="col-start-1 row-start-1"
            >
              <h2 className="mx-auto max-w-xs text-4xl font-semibold uppercase leading-none tracking-tight sm:text-5xl">
                {slide.title}
              </h2>
              <p className="mt-5 text-sm">{slide.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
