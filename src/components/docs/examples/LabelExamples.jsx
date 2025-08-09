import { ExampleCard } from "./common";

export default function LabelExamples() {
  return (
    <ExampleCard
      title="Form label"
      code={`<label className=\"text-sm\">\n  Email\n  <input className=\"mt-1 block w-full rounded-md border px-3 py-2\" />\n</label>`}
    >
      <label className="text-sm">
        Email
        <input className="mt-1 block w-full rounded-md border border-black/15 dark:border-white/15 bg-transparent px-3 py-2 outline-none" />
      </label>
    </ExampleCard>
  );
}

