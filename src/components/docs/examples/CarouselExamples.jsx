import { ExampleCard } from "./common";

export default function CarouselExamples() {
  return (
    <ExampleCard
      title="Slides (static)"
      code={`<div className="flex gap-3 overflow-x-auto">
  <div className="h-28 w-48 shrink-0 rounded-lg border" />
  <div className="h-28 w-48 shrink-0 rounded-lg border bg-indigo-500/10" />
  <div className="h-28 w-48 shrink-0 rounded-lg border" />
  <div className="h-28 w-48 shrink-0 rounded-lg border" />
</div>`}
    >
      <div className="flex gap-3 overflow-x-auto">
        {[1,2,3,4].map((i) => (
          <div key={i} className={`h-28 w-48 shrink-0 rounded-lg border border-black/10 dark:border-white/10 ${i===2?"bg-indigo-500/10": ""}`} />
        ))}
      </div>
    </ExampleCard>
  );
}

