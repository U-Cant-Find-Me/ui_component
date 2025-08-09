import { ExampleCard } from "./common";

export default function SelectExamples() {
  return (
    <ExampleCard
      title="Field (static)"
      code={`<div className=\"relative inline-block w-56\">\n  <select className=\"w-full appearance-none rounded-md border px-3 py-2 text-sm\">\n    <option>Apple</option>\n    <option>Banana</option>\n    <option>Cherry</option>\n  </select>\n  <svg className=\"pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M7 10l5 5 5-5z\"/></svg>\n</div>`}
    >
      <div className="relative inline-block w-56">
        <select className="w-full appearance-none rounded-md border border-black/15 dark:border-white/15 bg-transparent px-3 py-2 text-sm outline-none">
          <option>Apple</option>
          <option>Banana</option>
          <option>Cherry</option>
        </select>
        <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
    </ExampleCard>
  );
}

