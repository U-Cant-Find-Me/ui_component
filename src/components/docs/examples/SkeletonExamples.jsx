import { ExampleCard } from "./common";

export default function SkeletonExamples() {
  return (
    <ExampleCard
      title="Content loader"
      code={`<div className=\"space-y-2\">\n  <div className=\"h-4 w-1/3 rounded bg-black/10\" />\n  <div className=\"h-3 w-full rounded bg-black/10\" />\n  <div className=\"h-3 w-5/6 rounded bg-black/10\" />\n</div>`}
    >
      <div className="space-y-2">
        <div className="h-4 w-1/3 rounded bg-black/10 dark:bg-white/10" />
        <div className="h-3 w-full rounded bg-black/10 dark:bg-white/10" />
        <div className="h-3 w-5/6 rounded bg-black/10 dark:bg-white/10" />
      </div>
    </ExampleCard>
  );
}

