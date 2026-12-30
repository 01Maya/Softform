"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const words = "We offer you not only thoughtful programs, but the opportunity to immerse yourself in a healthy lifestyle".split(" ");

function Word({ text, index, progress }: { text: string; index: number; progress: MotionValue<number> }) {
  const opacity = useTransform(
    progress,
    [index / words.length, (index + 1) / words.length],
    [0.15, 1],
  );

  const color = text === "thoughtful" ? "text-lilac" : text === "opportunity" ? "text-rose" : "";

  return <motion.span style={{ opacity }} className={color}>{text} </motion.span>;
}

export default function ScrollWords() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.45"],
  });

  return (
    <h2 ref={ref} className="mx-auto max-w-3xl text-balance text-title font-semibold uppercase">
      {words.map((word, i) => (
        <Word key={i} text={word} index={i} progress={scrollYProgress} />
      ))}
    </h2>
  );
}
