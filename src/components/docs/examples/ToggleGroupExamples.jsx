import { ExampleCard } from "./common";

export default function ToggleGroupExamples() {
  return (
    <ExampleCard
      title="Segmented"
      code={`<div className=\"inline-flex rounded-md border p-1 text-sm\">\n  <button className=\"rounded px-2 py-1\">Day</button>\n  <button className=\"rounded bg-black/5 px-2 py-1\">Week</button>\n  <button className=\"rounded px-2 py-1\">Month</button>\n</div>`}
    >
      <div className="inline-flex rounded-md border border-black/10 dark:border-white/10 p-1 text-sm">
        <button className="rounded px-2 py-1">Day</button>
        <button className="rounded bg-black/5 px-2 py-1 dark:bg-white/10">Week</button>
        <button className="rounded px-2 py-1">Month</button>
      </div>
    </ExampleCard>
  );
}

