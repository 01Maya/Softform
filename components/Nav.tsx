"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";

const links = ["About", "Programs", "Schedule", "Membership"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const navigateTo = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault();
    close();

    window.setTimeout(() => {
      const section = document.querySelector(target);
      if (!section) return;

      section.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", target);
    }, 0);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-lilac/40 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <div className="hidden flex-1 justify-between pr-8 text-xs font-semibold uppercase md:flex lg:max-w-xl">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(event) => navigateTo(event, `#${link.toLowerCase()}`)}
              className="py-2 hover:text-rose"
            >
              {link === "About" ? "About us" : link}
            </a>
          ))}
        </div>
        <button
          className="py-2 text-xs font-semibold uppercase md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
        <a
          href="#contact"
          onClick={close}
          className="flex items-center rounded-full bg-lilac px-6 py-3 text-xs font-semibold uppercase transition hover:bg-blush"
        >
          Contact us
        </a>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="absolute inset-x-0 top-full overflow-hidden bg-paper shadow-lg md:hidden"
          >
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(event) => navigateTo(event, `#${link.toLowerCase()}`)}
                className="block border-t border-lilac/40 px-4 py-4 text-xl font-semibold uppercase"
              >
                {link === "About" ? "About us" : link}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
