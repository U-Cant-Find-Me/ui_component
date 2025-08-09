"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { sections } from "@/lib/sections";
import { slugify } from "@/lib/slugify";

export default function Navbar({ onMenuClick }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const entries = useMemo(() => {
    const list = [];
    for (const section of sections) {
      list.push({
        label: section.title,
        href: `/docs/${slugify(section.title)}`,
      });
      for (const item of section.items) {
        list.push({
          label: `${section.title} / ${item}`,
          href: `/docs/${slugify(section.title)}/${slugify(item)}`,
        });
      }
    }
    return list;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return entries
      .filter((e) => e.label.toLowerCase().includes(q))
      .slice(0, 8);
  }, [entries, query]);

  function go(href) {
    router.push(href);
    setQuery("");
    setIsOpen(false);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (results.length > 0) {
      go(results[0].href);
    }
  }

  return (
    <header className="sticky top-0 z-30 bg-white/70 dark:bg-neutral-900/70 backdrop-blur border-b border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open menu"
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M3.75 6.75h16.5v1.5H3.75zM3.75 11.25h16.5v1.5H3.75zM3.75 15.75h16.5v1.5H3.75z" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <Image
              src="/next.svg"
              alt="Logo"
              width={28}
              height={28}
              className="dark:invert"
            />
            <span className="font-semibold tracking-tight">UI Components</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <form onSubmit={onSubmit} className="relative hidden sm:block">
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              onBlur={() => setTimeout(() => setIsOpen(false), 150)}
              placeholder="Search docs..."
              className="w-64 rounded-md bg-black/5 dark:bg-white/10 px-3 py-1.5 pr-9 outline-none focus:ring-2 ring-black/20 dark:ring-white/20 placeholder:text-foreground/60"
              aria-label="Search"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 opacity-80">
                <path d="M10 4a6 6 0 104.472 10.03l4.249 4.25 1.414-1.415-4.25-4.249A6 6 0 0010 4zm0 2a4 4 0 110 8 4 4 0 010-8z" />
              </svg>
            </button>

            {isOpen && results.length > 0 && (
              <div className="absolute z-20 mt-1 w-[28rem] max-w-[min(28rem,80vw)] rounded-md border border-black/10 bg-white p-1 shadow-lg dark:border-white/10 dark:bg-neutral-900">
                {results.map((r) => (
                  <button
                    key={r.href}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => go(r.href)}
                    className="block w-full rounded px-2 py-1.5 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            )}
          </form>

          <div
            className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 shadow-inner"
            title="Profile"
          />
        </div>
      </div>
    </header>
  );
}

