import { ExampleCard } from "./common";

export default function ProgressExamples() {
  return (
    <ExampleCard
      title="Bar"
      code={`<div className=\"h-2 w-full overflow-hidden rounded bg-black/10\">\n  <div className=\"h-full w-2/3 bg-gradient-to-r from-indigo-500 to-fuchsia-500\" />\n</div>`}
    >
      <div className="h-2 w-full overflow-hidden rounded bg-black/10 dark:bg-white/10">
        <div className="h-full w-2/3 bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
      </div>
    </ExampleCard>
  );
}

