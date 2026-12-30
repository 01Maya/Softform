"use client";

import Photo from "./Photo";
import ScrollWords from "./ScrollWords";

const cards = ["Breathe", "Thrive", "Balance"];
const images = ["breathe", "balance", "stretch"];
const targets = ["#schedule", "#programs", "#contact"];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-28 text-center">
      <p className="mb-6 text-xs font-semibold uppercase">About<br />Softform</p>
      <ScrollWords />
      <p className="mx-auto mt-8 max-w-sm text-base leading-relaxed">
        Find your strength at your own pace, with coaches who notice the details.
      </p>
      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {cards.map((card, i) => (
          <div key={card} className="relative">
            <Photo
              src={`/images/${images[i]}.jpg`}
              label={card}
              className="aspect-[4/5]"
              position={i === 1 ? "center 45%" : "center 25%"}
            />
            <a
              href={targets[i]}
              className="absolute right-3 top-3 rounded-full bg-lilac px-5 py-2 text-xs font-semibold uppercase transition hover:bg-blush"
            >
              {card}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
