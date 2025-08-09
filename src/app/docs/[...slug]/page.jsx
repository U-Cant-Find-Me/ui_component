import Link from "next/link";
import { notFound } from "next/navigation";
import { sections } from "@/lib/sections";
import { slugify } from "@/lib/slugify";
import { exampleRegistry } from "@/components/docs/examples/registry";
import GenericExamples from "@/components/docs/examples/GenericExamples";

function findBySlug(slugParts) {
  // slugParts: [section, item] or [section]
  if (!slugParts || slugParts.length === 0) return {};
  const [sectionSlug, itemSlug] = slugParts;
  const section = sections.find((s) => slugify(s.title) === sectionSlug);
  if (!section) return {};
  if (!itemSlug) return { section };
  const item = section.items.find((i) => slugify(i) === itemSlug);
  if (!item) return { section };
  return { section, item };
}

export function generateStaticParams() {
  const params = [];
  for (const section of sections) {
    const sectionSlug = slugify(section.title);
    params.push({ slug: [sectionSlug] });
    for (const item of section.items) {
      params.push({ slug: [sectionSlug, slugify(item)] });
    }
  }
  return params;
}

export default async function DocsPage({ params }) {
  const { slug: slugParam } = await params;
  const slugParts = Array.isArray(slugParam) ? slugParam : [];
  const { section, item } = findBySlug(slugParts);

  if (!section) {
    notFound();
  }

  const title = [section?.title, item].filter(Boolean).join(" · ");

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6 text-sm text-foreground/60">
        <Link href="/">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/docs/${slugify(section.title)}`}>{section.title}</Link>
        {item ? (
          <>
            <span className="mx-2">/</span>
            <span>{item}</span>
          </>
        ) : null}
      </div>

      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-foreground/70">
        {item
          ? `Documentation and examples for ${item}.`
          : `Overview and links for ${section.title}.`}
      </p>

      <div className="mt-8 space-y-6">
        {item ? (
          <>
            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <h2 className="font-semibold">Quick start</h2>
              <pre className="mt-3 rounded bg-black/5 dark:bg-white/10 p-3 text-sm overflow-x-auto"><code>{`// Install any dependencies (example)
npm install @radix-ui/react-${slugify(item)}

// Use in a component
import { /* ... */ } from "@radix-ui/react-${slugify(item)}";`}</code></pre>
            </div>

            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <h2 className="font-semibold">Usage</h2>
              <p className="mt-2 text-sm text-foreground/80">Add examples and API details specific to {item} here.</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Examples</h2>
              {(() => {
                const key = item.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
                const Component = exampleRegistry[key];
                return Component ? <Component /> : <GenericExamples />;
              })()}
            </div>
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}

