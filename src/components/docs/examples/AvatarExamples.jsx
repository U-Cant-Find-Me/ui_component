import { ExampleCard } from "./common";

export default function AvatarExamples() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard title="Image" code={`<div className="h-12 w-12 overflow-hidden rounded-full bg-black/10" />`}>
        <div className="h-12 w-12 overflow-hidden rounded-full bg-black/10 dark:bg-white/10" />
      </ExampleCard>
      <ExampleCard title="Initials" code={`<div className="grid h-12 w-12 place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white">JD</div>`}>
        <div className="grid h-12 w-12 place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white">JD</div>
      </ExampleCard>
      <ExampleCard title="Fallback" code={`<div className="grid h-12 w-12 place-items-center rounded-full border border-dashed text-xs text-foreground/60">No img</div>`}>
        <div className="grid h-12 w-12 place-items-center rounded-full border border-dashed border-black/20 dark:border-white/20 text-xs text-foreground/60">No img</div>
      </ExampleCard>
      <ExampleCard title="Squared" code={`<div className="h-12 w-12 overflow-hidden rounded bg-black/10" />`}>
        <div className="h-12 w-12 overflow-hidden rounded bg-black/10 dark:bg-white/10" />
      </ExampleCard>
    </div>
  );
}

