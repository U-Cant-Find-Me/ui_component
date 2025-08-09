import { ExampleCard } from "./common";

export default function TooltipExamples() {
  return (
    <ExampleCard
      title="Tooltip (static)"
      code={`<div className=\"relative inline-block\">\n  <button className=\"rounded-md border px-3 py-1.5 text-sm\">Hover</button>\n  <div className=\"absolute left-1/2 -translate-x-1/2 -translate-y-2 rounded bg-black px-2 py-1 text-xs text-white\">Tooltip text</div>\n</div>`}
    >
      <div className="relative inline-block">
        <button className="rounded-md border border-black/15 dark:border-white/15 px-3 py-1.5 text-sm">Hover</button>
        <div className="absolute left-1/2 z-10 -translate-x-1/2 -translate-y-2 rounded bg-black px-2 py-1 text-xs text-white">Tooltip text</div>
      </div>
    </ExampleCard>
  );
}

