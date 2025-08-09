import { ExampleCard } from "./common";

export default function TextareaExamples() {
  return (
    <ExampleCard
      title="Default"
      code={`<textarea className=\"w-full rounded-md border px-3 py-2\" rows={4} placeholder=\"Write something...\" />`}
    >
      <textarea className="w-full rounded-md border border-black/15 dark:border-white/15 bg-transparent px-3 py-2 outline-none" rows={4} placeholder="Write something..." />
    </ExampleCard>
  );
}

