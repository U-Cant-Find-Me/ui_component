import { ExampleCard } from "./common";

export default function ToggleExamples() {
  return (
    <ExampleCard
      title="Button"
      code={`<div className=\"flex gap-2\">\n  <button className=\"rounded-md border px-3 py-1.5 text-sm\">Bold</button>\n  <button className=\"rounded-md bg-foreground px-3 py-1.5 text-sm text-background\">Italic</button>\n  <button className=\"rounded-md border px-3 py-1.5 text-sm\">Underline</button>\n</div>`}
    >
      <div className="flex gap-2">
        <button className="rounded-md border border-black/15 px-3 py-1.5 text-sm dark:border-white/15">Bold</button>
        <button className="rounded-md bg-foreground px-3 py-1.5 text-sm text-background">Italic</button>
        <button className="rounded-md border border-black/15 px-3 py-1.5 text-sm dark:border-white/15">Underline</button>
      </div>
    </ExampleCard>
  );
}

