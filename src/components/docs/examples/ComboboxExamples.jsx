import { ExampleCard } from "./common";

export default function ComboboxExamples() {
  return (
    <ExampleCard
      title="Autocomplete (static)"
      code={`<div className="relative">
  <input className="w-full rounded-md border px-3 py-2" placeholder="Search…" />
  <div className="absolute z-10 mt-1 w-full rounded-md border bg-white p-2 text-sm">
    <div className="rounded px-2 py-1 hover:bg-black/5">Apple</div>
    <div className="rounded px-2 py-1 hover:bg-black/5">Banana</div>
    <div className="rounded px-2 py-1 hover:bg-black/5">Cherry</div>
  </div>
</div>`}
    >
      <div className="relative">
        <input className="w-full rounded-md border border-black/15 dark:border-white/15 bg-transparent px-3 py-2 outline-none" placeholder="Search…" />
        <div className="absolute z-10 mt-1 w-full rounded-md border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-900 p-2 text-sm">
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Apple</div>
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Banana</div>
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Cherry</div>
        </div>
      </div>
    </ExampleCard>
  );
}

