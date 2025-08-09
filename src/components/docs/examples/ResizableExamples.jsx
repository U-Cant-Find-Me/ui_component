import { ExampleCard } from "./common";

export default function ResizableExamples() {
  return (
    <ExampleCard
      title="Split (static)"
      code={`<div className=\"flex h-32 overflow-hidden rounded border\">\n  <div className=\"w-1/2 bg-black/5\" />\n  <div className=\"w-1 bg-black/20\" />\n  <div className=\"flex-1 bg-black/5\" />\n</div>`}
    >
      <div className="flex h-32 overflow-hidden rounded border border-black/10 dark:border-white/10">
        <div className="w-1/2 bg-black/5 dark:bg-white/10" />
        <div className="w-1 bg-black/20 dark:bg-white/20" />
        <div className="flex-1 bg-black/5 dark:bg-white/10" />
      </div>
    </ExampleCard>
  );
}

