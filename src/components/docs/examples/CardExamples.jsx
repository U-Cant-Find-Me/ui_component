import { ExampleCard } from "./common";

export default function CardExamples() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <ExampleCard title="Outline" code={`<div className="rounded-lg border border-black/10 p-4 dark:border-white/10">
  <div className="font-semibold">Card title</div>
  <p className="mt-1 text-sm text-foreground/70">Card content goes here.</p>
</div>`}>
        <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
          <div className="font-semibold">Card title</div>
          <p className="mt-1 text-sm text-foreground/70">Card content goes here.</p>
        </div>
      </ExampleCard>
      <ExampleCard title="Soft" code={`<div className="rounded-lg bg-black/5 p-4 dark:bg-white/10">
  <div className="font-semibold">Card title</div>
  <p className="mt-1 text-sm text-foreground/70">Card content goes here.</p>
</div>`}>
        <div className="rounded-lg bg-black/5 dark:bg-white/10 p-4">
          <div className="font-semibold">Card title</div>
          <p className="mt-1 text-sm text-foreground/70">Card content goes here.</p>
        </div>
      </ExampleCard>
      <ExampleCard title="Accent" code={`<div className="rounded-lg p-4 border border-black/10 dark:border-white/10">
  <div className="h-1 w-16 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
  <div className="mt-3 font-semibold">Card title</div>
  <p className="mt-1 text-sm text-foreground/70">Card content goes here.</p>
</div>`}>
        <div className="rounded-lg p-4 border border-black/10 dark:border-white/10">
          <div className="h-1 w-16 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
          <div className="mt-3 font-semibold">Card title</div>
          <p className="mt-1 text-sm text-foreground/70">Card content goes here.</p>
        </div>
      </ExampleCard>
      <ExampleCard title="Elevated" code={`<div className="rounded-lg border border-black/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-neutral-900">
  <div className="font-semibold">Card title</div>
  <p className="mt-1 text-sm text-foreground/70">Card content goes here.</p>
</div>`}>
        <div className="rounded-lg border border-black/10 dark:border-white/10 bg-white p-4 shadow-sm dark:bg-neutral-900">
          <div className="font-semibold">Card title</div>
          <p className="mt-1 text-sm text-foreground/70">Card content goes here.</p>
        </div>
      </ExampleCard>
    </div>
  );
}

