import { ExampleCard } from "./common";

export default function HoverCardExamples() {
  return (
    <ExampleCard
      title="Hover card (static)"
      code={`<div className=\"relative inline-block\">\n  <button className=\"rounded-md border px-3 py-1.5 text-sm\">Hover me</button>\n  <div className=\"absolute left-1/2 z-10 mt-2 w-56 -translate-x-1/2 rounded-md border bg-white p-3 text-sm shadow-sm\">\n    <div className=\"font-medium\">Title</div>\n    <div className=\"mt-1 text-foreground/70\">Additional information on hover.</div>\n  </div>\n</div>`}
    >
      <div className="relative inline-block">
        <button className="rounded-md border border-black/15 dark:border-white/15 px-3 py-1.5 text-sm">Hover me</button>
        <div className="absolute left-1/2 z-10 mt-2 w-56 -translate-x-1/2 rounded-md border border-black/10 dark:border-white/10 bg-white p-3 text-sm shadow-sm dark:bg-neutral-900">
          <div className="font-medium">Title</div>
          <div className="mt-1 text-foreground/70">Additional information on hover.</div>
        </div>
      </div>
    </ExampleCard>
  );
}

