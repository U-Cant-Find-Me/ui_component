import { ExampleCard } from "./common";

export default function CollapsibleExamples() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard title="Default" code={`<div className="rounded-md border p-3">
  <div className="font-medium">Title</div>
  <div className="mt-2 text-sm">Collapsed content…</div>
</div>`}>
        <div className="rounded-md border border-black/10 dark:border-white/10 p-3">
          <div className="font-medium">Title</div>
          <div className="mt-2 text-sm text-foreground/70">Collapsed content…</div>
        </div>
      </ExampleCard>
      <ExampleCard title="Soft" code={`<div className="rounded-md bg-black/5 p-3 dark:bg-white/10">
  <div className="font-medium">Title</div>
  <div className="mt-2 text-sm">Content</div>
</div>`}>
        <div className="rounded-md bg-black/5 p-3 dark:bg-white/10">
          <div className="font-medium">Title</div>
          <div className="mt-2 text-sm text-foreground/70">Content</div>
        </div>
      </ExampleCard>
      <ExampleCard title="Borderless" code={`<div className="p-3">
  <div className="font-medium">Title</div>
  <div className="mt-2 text-sm">Content</div>
</div>`}>
        <div className="p-3">
          <div className="font-medium">Title</div>
          <div className="mt-2 text-sm text-foreground/70">Content</div>
        </div>
      </ExampleCard>
      <ExampleCard title="Accent" code={`<div className="rounded-md border p-3">
  <div className="h-1 w-12 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
  <div className="mt-2 text-sm">Content</div>
</div>`}>
        <div className="rounded-md border border-black/10 dark:border-white/10 p-3">
          <div className="h-1 w-12 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
          <div className="mt-2 text-sm text-foreground/70">Content</div>
        </div>
      </ExampleCard>
    </div>
  );
}

