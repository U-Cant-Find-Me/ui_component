import { ExampleCard } from "./common";

export default function MenubarExamples() {
  return (
    <ExampleCard
      title="Top bar"
      code={`<div className=\"flex gap-2 rounded-md border p-1 text-sm\">\n  <button className=\"rounded px-2 py-1\">File</button>\n  <button className=\"rounded px-2 py-1\">Edit</button>\n  <button className=\"rounded px-2 py-1\">View</button>\n</div>`}
    >
      <div className="flex gap-2 rounded-md border border-black/10 dark:border-white/10 p-1 text-sm">
        <button className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">File</button>
        <button className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Edit</button>
        <button className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">View</button>
      </div>
    </ExampleCard>
  );
}

