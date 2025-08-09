import { ExampleCard } from "./common";

export default function CommandExamples() {
  return (
    <ExampleCard
      title="Palette (static)"
      code={`<div className="rounded-lg border p-2">
  <input className="w-full rounded-md bg-black/5 px-3 py-2 text-sm" placeholder="Type a command or search…" />
  <div className="mt-2 divide-y text-sm">
    <div className="px-3 py-2">Open File…</div>
    <div className="px-3 py-2">New Window</div>
    <div className="px-3 py-2">Settings</div>
  </div>
</div>`}
    >
      <div className="rounded-lg border border-black/10 dark:border-white/10 p-2">
        <input className="w-full rounded-md bg-black/5 dark:bg-white/10 px-3 py-2 text-sm outline-none" placeholder="Type a command or search…" />
        <div className="mt-2 divide-y divide-black/10 dark:divide-white/10 text-sm">
          <div className="px-3 py-2">Open File…</div>
          <div className="px-3 py-2">New Window</div>
          <div className="px-3 py-2">Settings</div>
        </div>
      </div>
    </ExampleCard>
  );
}

