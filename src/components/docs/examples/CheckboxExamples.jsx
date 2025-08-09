import { ExampleCard } from "./common";

export default function CheckboxExamples() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard title="Checked" code={`<label className="flex items-center gap-2 text-sm">
  <span className="grid h-4 w-4 place-items-center rounded border"><span className="h-2.5 w-2.5 bg-foreground" /></span>
  Checked
</label>`}>
        <label className="flex items-center gap-2 text-sm"><span className="grid h-4 w-4 place-items-center rounded border border-black/20 dark:border-white/20"><span className="h-2.5 w-2.5 bg-foreground" /></span>Checked</label>
      </ExampleCard>
      <ExampleCard title="Unchecked" code={`<label className="flex items-center gap-2 text-sm">
  <span className="h-4 w-4 rounded border" />
  Unchecked
</label>`}>
        <label className="flex items-center gap-2 text-sm"><span className="h-4 w-4 rounded border border-black/20 dark:border-white/20" />Unchecked</label>
      </ExampleCard>
      <ExampleCard title="Indeterminate" code={`<label className="flex items-center gap-2 text-sm">
  <span className="grid h-4 w-4 place-items-center rounded border"><span className="h-0.5 w-2 bg-foreground" /></span>
  Indeterminate
</label>`}>
        <label className="flex items-center gap-2 text-sm"><span className="grid h-4 w-4 place-items-center rounded border border-black/20 dark:border-white/20"><span className="h-0.5 w-2 bg-foreground" /></span>Indeterminate</label>
      </ExampleCard>
      <ExampleCard title="Disabled" code={`<label className="flex items-center gap-2 text-sm opacity-60">
  <span className="h-4 w-4 rounded border" />
  Disabled
</label>`}>
        <label className="flex items-center gap-2 text-sm opacity-60"><span className="h-4 w-4 rounded border border-black/20 dark:border-white/20" />Disabled</label>
      </ExampleCard>
    </div>
  );
}

