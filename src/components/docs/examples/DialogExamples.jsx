import { ExampleCard } from "./common";

export default function DialogExamples() {
  return (
    <ExampleCard title="Modal (static)" code={`<div className=\"relative\">\n  <div className=\"absolute inset-0 bg-black/40\" />\n  <div className=\"relative mx-auto w-full max-w-md rounded-lg border bg-white p-4 shadow-sm\">\n    <div className=\"text-lg font-semibold\">Dialog title</div>\n    <p className=\"mt-2 text-sm text-foreground/70\">Dialog description content goes here.</p>\n    <div className=\"mt-4 flex justify-end gap-2\">\n      <button className=\"rounded-md border px-3 py-1.5 text-sm\">Cancel</button>\n      <button className=\"rounded-md bg-foreground px-3 py-1.5 text-sm text-background\">Confirm</button>\n    </div>\n  </div>\n</div>`}>
      <div className="relative">
        <div className="absolute inset-0 rounded-lg bg-black/40" />
        <div className="relative mx-auto w-full max-w-md rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-900 p-4">
          <div className="text-lg font-semibold">Dialog title</div>
          <p className="mt-2 text-sm text-foreground/70">Dialog description content goes here.</p>
          <div className="mt-4 flex justify-end gap-2">
            <button className="rounded-md border border-black/15 dark:border-white/15 px-3 py-1.5 text-sm">Cancel</button>
            <button className="rounded-md bg-foreground px-3 py-1.5 text-sm text-background">Confirm</button>
          </div>
        </div>
      </div>
    </ExampleCard>
  );
}

