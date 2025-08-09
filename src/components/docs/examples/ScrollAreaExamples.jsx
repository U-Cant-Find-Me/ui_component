import { ExampleCard } from "./common";

export default function ScrollAreaExamples() {
  return (
    <ExampleCard
      title="Scrollable box"
      code={`<div className=\"h-28 overflow-auto rounded border p-3 text-sm\">\n  {/* long content */}\n</div>`}
    >
      <div className="h-28 overflow-auto rounded border border-black/10 dark:border-white/10 p-3 text-sm">
        {Array.from({ length: 20 }).map((_, i) => (
          <p key={i} className="text-foreground/80">Scrollable content line {i + 1}</p>
        ))}
      </div>
    </ExampleCard>
  );
}

