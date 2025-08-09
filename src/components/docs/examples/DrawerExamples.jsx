import { ExampleCard } from "./common";

export default function DrawerExamples() {
  return (
    <ExampleCard title="Left sheet (static)" code={`<div className=\"relative h-40 overflow-hidden rounded-lg border\">\n  <div className=\"absolute inset-0 bg-black/30\" />\n  <div className=\"absolute inset-y-0 left-0 w-64 bg-white p-4\">\n    <div className=\"font-medium\">Drawer title</div>\n    <p className=\"mt-2 text-sm text-foreground/70\">Some content inside a drawer.</p>\n  </div>\n</div>`}>
      <div className="relative h-40 overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-y-0 left-0 w-64 bg-white p-4 dark:bg-neutral-900">
          <div className="font-medium">Drawer title</div>
          <p className="mt-2 text-sm text-foreground/70">Some content inside a drawer.</p>
        </div>
      </div>
    </ExampleCard>
  );
}

