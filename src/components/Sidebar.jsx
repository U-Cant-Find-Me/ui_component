"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { sections } from "@/lib/sections";
import { slugify } from "@/lib/slugify";

function Section({ title, items, initiallyOpen = false, onNavigate }) {
  const [open, setOpen] = useState(initiallyOpen);
  const sectionId = useMemo(() => slugify(title), [title]);
  return (
    <div className="select-none">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`section-${sectionId}`}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10 text-sm font-semibold"
      >
        <span>{title}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
        >
          <path d="M6.707 8.293L12 13.586l5.293-5.293 1.414 1.414L12 16.414 5.293 9.707l1.414-1.414z" />
        </svg>
      </button>

      <div
        id={`section-${sectionId}`}
        className={`${open ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all`}
      >
        <nav className="mt-1 mb-2 space-y-0.5">
          {items.map((label) => {
            const href = `/docs/${slugify(title)}/${slugify(label)}`;
            return (
              <Link
                key={label}
                href={href}
                onClick={onNavigate}
                className="block rounded-md px-3 py-1.5 text-sm text-foreground/75 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10"
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-64 lg:flex-col bg-white/80 dark:bg-neutral-900/80 backdrop-blur border-r border-black/10 dark:border-white/10">
        <div className="px-3 py-4 space-y-2 overflow-y-auto scrollbar-none">
          {sections.map((section, idx) => (
            <Section
              key={section.title}
              title={section.title}
              items={section.items}
              initiallyOpen={idx < 2}
            />
          ))}
        </div>
      </aside>

      {/* Mobile overlay + drawer */}
      <div
        className={`${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} lg:hidden fixed inset-0 z-50 transition-opacity`}
      >
        <div className="absolute inset-0 bg-black/40" onClick={onClose} />

        <aside
          className={`${open ? "translate-x-0" : "-translate-x-full"} absolute left-0 top-0 bottom-0 w-80 bg-white dark:bg-neutral-900 border-r border-black/10 dark:border-white/10 p-4 transition-transform`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm uppercase tracking-wider text-foreground/60">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M6.225 4.811L4.811 6.225 10.586 12l-5.775 5.775 1.414 1.414L12 13.414l5.775 5.775 1.414-1.414L13.414 12l5.775-5.775-1.414-1.414L12 10.586 6.225 4.811z" />
              </svg>
            </button>
          </div>

          <div className="space-y-2 overflow-y-auto scrollbar-none h-full pr-1">
            {sections.map((section, idx) => (
              <Section
                key={section.title}
                title={section.title}
                items={section.items}
                initiallyOpen={idx < 2}
                onNavigate={onClose}
              />
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}

