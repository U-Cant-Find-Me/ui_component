import { ExampleCard } from "./common";

export default function InputOTPExamples() {
  return (
    <ExampleCard
      title="Boxes"
      code={`<div className=\"flex gap-2\">\n  {Array.from({ length: 6 }).map((_, i) => (\n    <input key={i} className=\"h-10 w-10 rounded-md border text-center\" defaultValue={i === 2 ? '7' : ''} />\n  ))}\n</div>`}
    >
      <div className="flex gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <input key={i} className="h-10 w-10 rounded-md border border-black/15 dark:border-white/15 text-center outline-none" defaultValue={i === 2 ? "7" : ""} />
        ))}
      </div>
    </ExampleCard>
  );
}

