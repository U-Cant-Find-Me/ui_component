import { ExampleCard } from "./common";

export default function SliderExamples() {
  return (
    <ExampleCard
      title="Single"
      code={`<div className=\"relative h-1 rounded bg-black/10\">\n  <div className=\"absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border bg-white\" style={{ left: '60%' }} />\n</div>`}
    >
      <div className="relative h-1 rounded bg-black/10 dark:bg-white/10">
        <div className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-black/20 bg-white dark:border-white/20 dark:bg-neutral-900" style={{left: "60%"}} />
      </div>
    </ExampleCard>
  );
}

