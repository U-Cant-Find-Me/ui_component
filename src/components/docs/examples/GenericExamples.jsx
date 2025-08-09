import { ExampleCard } from "./common";

export default function GenericExamples() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ExampleCard title="Soft">
        <div className="h-24 rounded-lg bg-black/5 dark:bg-white/10" />
      </ExampleCard>
      <ExampleCard title="Outline">
        <div className="h-24 rounded-lg border border-black/10 dark:border-white/10" />
      </ExampleCard>
      <ExampleCard title="Gradient">
        <div className="h-24 rounded-lg bg-gradient-to-br from-indigo-500/20 via-violet-500/20 to-fuchsia-500/20" />
      </ExampleCard>
    </div>
  );
}

