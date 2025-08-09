import { ExampleCard } from "./common";

export default function InputExamples() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <ExampleCard title="Default" code={`<input className="w-full rounded-md border border-black/15 bg-transparent px-3 py-2" placeholder="Enter text" />`}>
        <input className="w-full rounded-md border border-black/15 dark:border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 ring-black/20 dark:ring-white/20" placeholder="Enter text" />
      </ExampleCard>
      <ExampleCard title="With icon" code={`<div className="relative">
  <svg className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" viewBox="0 0 24 24" fill="currentColor"><path d="M10 4a6 6 0 104.472 10.03l4.249 4.25 1.414-1.415-4.25-4.249A6 6 0 0010 4zm0 2a4 4 0 110 8 4 4 0 010-8z" /></svg>
  <input className="w-full rounded-md border border-black/15 bg-transparent pl-8 pr-3 py-2" placeholder="Search" />
</div>`}>
        <div className="relative">
          <svg className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" viewBox="0 0 24 24" fill="currentColor"><path d="M10 4a6 6 0 104.472 10.03l4.249 4.25 1.414-1.415-4.25-4.249A6 6 0 0010 4zm0 2a4 4 0 110 8 4 4 0 010-8z" /></svg>
          <input className="w-full rounded-md border border-black/15 dark:border-white/15 bg-transparent pl-8 pr-3 py-2 outline-none focus:ring-2 ring-black/20 dark:ring-white/20" placeholder="Search" />
        </div>
      </ExampleCard>
      <ExampleCard title="Filled" code={`<input className="w-full rounded-md bg-black/5 px-3 py-2" placeholder="Filled input" />`}>
        <input className="w-full rounded-md bg-black/5 dark:bg-white/10 px-3 py-2 outline-none focus:ring-2 ring-black/20 dark:ring-white/20" placeholder="Filled input" />
      </ExampleCard>
      <ExampleCard title="Disabled" code={`<input disabled className="w-full rounded-md border border-black/15 bg-black/5 px-3 py-2 opacity-60" placeholder="Disabled" />`}>
        <input disabled className="w-full rounded-md border border-black/15 dark:border-white/15 bg-black/5 px-3 py-2 opacity-60 outline-none" placeholder="Disabled" />
      </ExampleCard>
    </div>
  );
}

