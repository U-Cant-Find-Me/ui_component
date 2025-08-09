import { ExampleCard } from "./common";

export default function ContextMenuExamples() {
  return (
    <ExampleCard
      title="Menu (static)"
      code={`<div className="w-56 rounded-md border bg-white p-1 text-sm">
  <div className="rounded px-2 py-1 hover:bg-black/5">Cut</div>
  <div className="rounded px-2 py-1 hover:bg-black/5">Copy</div>
  <div className="rounded px-2 py-1 hover:bg-black/5">Paste</div>
  <div className="my-1 h-px bg-black/10" />
  <div className="rounded px-2 py-1 hover:bg-black/5">Delete</div>
</div>`}
    >
      <div className="w-56 rounded-md border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-900 p-1 text-sm">
        <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Cut</div>
        <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Copy</div>
        <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Paste</div>
        <div className="my-1 h-px bg-black/10 dark:bg-white/10" />
        <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Delete</div>
      </div>
    </ExampleCard>
  );
}

