"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Photo from "./Photo";

const programs = ["Stretching", "Sculpt", "Fitness", "Suspension"];

export default function Programs() {
  const [active, setActive] = useState(programs[0]);

  return (
    <section id="programs" className="scroll-mt-20 py-28 text-center">
      <h2 className="mb-8 text-xs font-semibold uppercase">Programs<br />Softform</h2>
      <div className="mx-auto flex max-w-xl flex-col items-center gap-2">
        {programs.map((program, i) => (
          <div key={program} className="w-full">
            <button
              onClick={() => setActive(program)}
              aria-expanded={active === program}
              className={`text-title font-semibold uppercase transition ${
                active === program ? "text-ink" : "text-ink/30 hover:text-ink/60"
              }`}
            >
              {program}
              <sub className="ml-1 text-xs tracking-normal">(0{i + 1})</sub>
            </button>
            <AnimatePresence initial={false}>
              {active === program && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-2 gap-3 py-4">
                    {[1, 2, 3, 4].map((n) => (
                      <Photo
                        key={n}
                        src={`/images/${program.toLowerCase()}-${n}.jpg`}
                        label={`${program} photo ${n}`}
                        className="aspect-[4/5]"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <a
        href={`mailto:hello@softform.example?subject=${active} program`}
        className="mx-auto mt-8 flex max-w-xs items-center justify-center rounded-full bg-lilac px-6 py-3 text-sm font-semibold uppercase transition hover:bg-blush"
      >
        Choose my program
      </a>
    </section>
  );
}
