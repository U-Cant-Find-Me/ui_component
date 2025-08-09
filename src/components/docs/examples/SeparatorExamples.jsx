import { ExampleCard } from "./common";

export default function SeparatorExamples() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <ExampleCard title="Horizontal" code={`<div className=\"h-px w-full bg-black/10\" />`}>
        <div className="h-px w-full bg-black/10 dark:bg-white/10" />
      </ExampleCard>
      <ExampleCard title="Vertical" code={`<div className=\"h-10 w-px bg-black/10\" />`}>
        <div className="h-10 w-px bg-black/10 dark:bg-white/10" />
      </ExampleCard>
      <ExampleCard title="Dashed" code={`<div className=\"h-px w-full border-t border-dashed\" />`}>
        <div className="h-px w-full border-t border-dashed border-black/20 dark:border-white/20" />
      </ExampleCard>
      <ExampleCard title="With label" code={`<div className=\"flex items-center gap-2\"><span className=\"h-px flex-1 bg-black/10\" /><span className=\"text-xs\">Label</span><span className=\"h-px flex-1 bg-black/10\" /></div>`}>
        <div className="flex items-center gap-2"><span className="h-px flex-1 bg-black/10 dark:bg-white/10" /><span className="text-xs">Label</span><span className="h-px flex-1 bg-black/10 dark:bg-white/10" /></div>
      </ExampleCard>
    </div>
  );
}

