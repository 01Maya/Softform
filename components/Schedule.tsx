"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const week: Record<string, string[][]> = {
  Mon: [
    ["07:00", "Stretching", "45 min"],
    ["12:30", "Sculpt", "50 min"],
    ["18:00", "Suspension", "45 min"],
  ],
  Tue: [
    ["07:00", "Sculpt", "50 min"],
    ["12:30", "Fitness", "50 min"],
    ["18:00", "Stretching", "45 min"],
  ],
  Wed: [
    ["07:00", "Fitness", "50 min"],
    ["12:30", "Stretching", "45 min"],
    ["18:00", "Sculpt", "50 min"],
  ],
  Thu: [
    ["07:00", "Suspension", "45 min"],
    ["12:30", "Sculpt", "50 min"],
    ["18:00", "Fitness", "50 min"],
  ],
  Fri: [
    ["07:00", "Suspension", "45 min"],
    ["12:30", "Fitness", "50 min"],
    ["18:00", "Stretching", "45 min"],
  ],
  Sat: [
    ["09:00", "Sculpt", "50 min"],
    ["11:00", "Stretching", "45 min"],
  ],
  Sun: [
    ["09:00", "Suspension", "45 min"],
    ["11:00", "Fitness", "50 min"],
    ["17:00", "Stretching", "45 min"],
  ],
};

export default function Schedule() {
  const [day, setDay] = useState("Mon");

  return (
    <section id="schedule" className="scroll-mt-20 pb-28">
      <h2 className="mb-8 text-center text-title font-semibold uppercase">Weekly schedule</h2>
      <div className="mx-auto mb-6 flex max-w-md rounded-full border border-lilac p-1">
        {Object.keys(week).map((name) => (
          <button
            key={name}
            onClick={() => setDay(name)}
            aria-pressed={day === name}
            className="relative h-11 flex-1 font-semibold"
          >
            {day === name && (
              <motion.span layoutId="day" className="absolute inset-0 rounded-full bg-lilac" />
            )}
            <span className="relative">{name}</span>
          </button>
        ))}
      </div>
      <ul className="space-y-2">
        {week[day].map(([time, name, length], i) => (
          <motion.li
            key={day + time}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="grid grid-cols-[4rem_1fr_auto] items-center gap-3 rounded-2xl border border-lilac/50 p-4 sm:grid-cols-[7rem_1fr_auto] sm:p-6"
          >
            <span className="font-semibold tabular-nums">{time}</span>
            <span>
              <span className="block font-semibold uppercase sm:text-xl">{name}</span>
              <span className="text-sm text-ink/70">{length}</span>
            </span>
            <a
              href={`mailto:hello@softform.example?subject=Book ${name} ${day} ${time}`}
              className="rounded-full border border-ink px-5 py-2 text-sm font-semibold hover:bg-ink hover:text-paper"
            >
              Book
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
