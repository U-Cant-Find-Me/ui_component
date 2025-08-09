import { ExampleCard } from "./common";

export default function RadioGroupExamples() {
  return (
    <ExampleCard
      title="Options"
      code={`<div className=\"flex items-center gap-6 text-sm\">\n  <label className=\"flex items-center gap-2\"><span className=\"grid h-4 w-4 place-items-center rounded-full border\"><span className=\"h-2 w-2 rounded-full bg-foreground\" /></span>One</label>\n  <label className=\"flex items-center gap-2\"><span className=\"h-4 w-4 rounded-full border\" />Two</label>\n</div>`}
    >
      <div className="flex items-center gap-6 text-sm">
        <label className="flex items-center gap-2"><span className="grid h-4 w-4 place-items-center rounded-full border border-black/20 dark:border-white/20"><span className="h-2 w-2 rounded-full bg-foreground" /></span>One</label>
        <label className="flex items-center gap-2"><span className="h-4 w-4 rounded-full border border-black/20 dark:border-white/20" />Two</label>
      </div>
    </ExampleCard>
  );
}

