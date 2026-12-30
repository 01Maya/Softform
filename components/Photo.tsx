"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = {
  src: string;
  label: string;
  className?: string;
  position?: string;
};

export default function Photo({ src, label, className = "", position = "center 20%" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["-2%", "2%"]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      className={`group overflow-hidden rounded-2xl ${className}`}
    >
      <motion.div
        role="img"
        aria-label={label}
        className="h-full w-full"
        variants={{
          hidden: { clipPath: "inset(100% 0 0 0)" },
          shown: { clipPath: "inset(0% 0 0 0)" },
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div style={{ y }} className="h-full w-full scale-[1.04]">
          <div
            className="h-full w-full bg-cover transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundPosition: position,
              backgroundImage: `url(${src}), linear-gradient(140deg, #9fd8ec, #fdd5f1 55%, #b5b3e0)`,
            }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
