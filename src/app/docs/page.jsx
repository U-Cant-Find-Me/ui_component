import Link from "next/link";
import { sections } from "@/lib/sections";
import { slugify } from "@/lib/slugify";

export default function DocsIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
      <p className="mt-2 text-foreground/70">Browse sections and components.</p>

      <div className="mt-8 space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <Link
                href={`/docs/${slugify(section.title)}`}
                className="text-sm text-foreground/70 hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {section.items.map((label) => (
                <Link
                  key={label}
                  href={`/docs/${slugify(section.title)}/${slugify(label)}`}
                  className="block rounded-lg border border-black/10 dark:border-white/10 p-4 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <div className="font-medium">{label}</div>
                  <div className="text-sm text-foreground/70">Open {label} docs</div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

