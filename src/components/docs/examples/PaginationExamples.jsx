import { ExampleCard } from "./common";

export default function PaginationExamples() {
  return (
    <ExampleCard
      title="Numbers"
      code={`<div className=\"flex items-center gap-1 text-sm\">\n  <button className=\"rounded-md border px-2 py-1\">Prev</button>\n  {[1,2,3,4,5].map((n) => (\n    <button key={n} className=\"h-8 w-8 rounded-md border\">{n}</button>\n  ))}\n  <button className=\"rounded-md border px-2 py-1\">Next</button>\n</div>`}
    >
      <div className="flex items-center gap-1 text-sm">
        <button className="rounded-md border border-black/15 dark:border-white/15 px-2 py-1">Prev</button>
        {[1,2,3,4,5].map((n) => (
          <button key={n} className={`h-8 w-8 rounded-md ${n===2?"bg-foreground text-background":"border border-black/15 dark:border-white/15"}`}>{n}</button>
        ))}
        <button className="rounded-md border border-black/15 dark:border-white/15 px-2 py-1">Next</button>
      </div>
    </ExampleCard>
  );
}

