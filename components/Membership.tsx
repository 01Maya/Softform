"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Drop in",
    price: "$18",
    unit: "per class",
    perks: ["One class", "Any class type"],
  },
  {
    name: "Monthly",
    price: "$99",
    unit: "per month",
    perks: ["Eight classes", "$12.38 per class"],
  },
  {
    name: "Unlimited",
    price: "$159",
    unit: "per month",
    perks: ["Unlimited classes", "Any class, any day"],
  },
];

export default function Membership() {
  const [selected, setSelected] = useState("Monthly");

  return (
    <section id="membership" className="scroll-mt-20 pb-28">
      <h2 className="mb-8 text-center text-title font-semibold uppercase">
        Membership
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.article
            key={plan.name}
            onClick={() => setSelected(plan.name)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
            viewport={{ once: true }}
            whileTap={{ scale: 0.98 }}
            className={`flex cursor-pointer flex-col rounded-2xl border p-6 transition-colors sm:p-8 ${
              selected === plan.name
                ? "border-ink bg-blush"
                : "border-ink/20"
            }`}
          >
            <h3 className="flex items-center justify-between font-semibold uppercase">
              {plan.name}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected(plan.name);
                }}
                aria-pressed={selected === plan.name}
                aria-label={`Select ${plan.name}`}
                className="rounded-full border border-ink px-3 py-1 text-xs"
              >
                {selected === plan.name ? "Selected" : "Select"}
              </button>
            </h3>

            <p className="mt-6 text-5xl font-semibold tracking-tight">
              {plan.price}
            </p>

            <p className="text-sm text-ink/70">{plan.unit}</p>

            <ul className="my-8 flex-1 space-y-3 text-sm">
              {plan.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <Check size={18} />
                  {perk}
                </li>
              ))}
            </ul>

            <a
              href={`mailto:hello@softformstudio.com?subject=${encodeURIComponent(
                `${plan.name} membership`,
              )}`}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-full border border-ink py-3 text-center text-sm font-semibold transition-colors ${
                selected === plan.name ? "bg-ink text-paper" : "hover:bg-lilac"
              }`}
            >
              Join {plan.name}
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
