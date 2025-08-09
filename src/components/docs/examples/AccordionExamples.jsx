import { ExampleCard } from "./common";

export default function AccordionExamples() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard title="Basic" code={`<div className="rounded-lg border divide-y">
  <details>
    <summary className="px-4 py-2 font-medium">What is Accordion?</summary>
    <div className="px-4 pb-4 text-sm">A vertically stacked set of expandable panels.</div>
  </details>
  <details>
    <summary className="px-4 py-2 font-medium">Can I have multiple open?</summary>
    <div className="px-4 pb-4 text-sm">Yes, depending on how you implement it.</div>
  </details>
</div>`}>
        <div className="rounded-lg border border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
          <details className="group open:bg-black/5 dark:open:bg-white/10">
            <summary className="cursor-pointer px-4 py-2 font-medium">What is Accordion?</summary>
            <div className="px-4 pb-4 text-sm text-foreground/80">A vertically stacked set of expandable panels.</div>
          </details>
          <details className="group">
            <summary className="cursor-pointer px-4 py-2 font-medium">Can I have multiple open?</summary>
            <div className="px-4 pb-4 text-sm text-foreground/80">Yes, depending on how you implement it.</div>
          </details>
        </div>
      </ExampleCard>
      <ExampleCard title="Single open" code={`<div className="rounded-lg border divide-y">
  <details open>
    <summary className="px-4 py-2 font-medium">Section A</summary>
    <div className="px-4 pb-4 text-sm">Only one panel visible.</div>
  </details>
  <details>
    <summary className="px-4 py-2 font-medium">Section B</summary>
    <div className="px-4 pb-4 text-sm">Hidden by default.</div>
  </details>
</div>`}>
        <div className="rounded-lg border border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
          <details open>
            <summary className="cursor-pointer px-4 py-2 font-medium">Section A</summary>
            <div className="px-4 pb-4 text-sm text-foreground/80">Only one panel visible.</div>
          </details>
          <details>
            <summary className="cursor-pointer px-4 py-2 font-medium">Section B</summary>
            <div className="px-4 pb-4 text-sm text-foreground/80">Hidden by default.</div>
          </details>
        </div>
      </ExampleCard>
      <ExampleCard title="With icons" code={`<div className="rounded-lg border divide-y">
  <details>
    <summary className="flex items-center gap-2 px-4 py-2 font-medium"><span className="h-2 w-2 rounded-full bg-emerald-500"/> Success</summary>
    <div className="px-4 pb-4 text-sm">Green dot signals success.</div>
  </details>
  <details>
    <summary className="flex items-center gap-2 px-4 py-2 font-medium"><span className="h-2 w-2 rounded-full bg-amber-500"/> Warning</summary>
    <div className="px-4 pb-4 text-sm">Amber dot signals caution.</div>
  </details>
</div>`}>
        <div className="rounded-lg border border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
          <details>
            <summary className="flex cursor-pointer items-center gap-2 px-4 py-2 font-medium"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Success</summary>
            <div className="px-4 pb-4 text-sm text-foreground/80">Green dot signals success.</div>
          </details>
          <details>
            <summary className="flex cursor-pointer items-center gap-2 px-4 py-2 font-medium"><span className="h-2 w-2 rounded-full bg-amber-500" /> Warning</summary>
            <div className="px-4 pb-4 text-sm text-foreground/80">Amber dot signals caution.</div>
          </details>
        </div>
      </ExampleCard>
      <ExampleCard title="Borderless" code={`<div className="divide-y">
  <details>
    <summary className="px-2 py-2 font-medium">Minimal style</summary>
    <div className="px-2 pb-4 text-sm">Clean, low contrast.</div>
  </details>
</div>`}>
        <div className="divide-y divide-black/10 dark:divide-white/10">
          <details className="group">
            <summary className="cursor-pointer px-2 py-2 font-medium hover:bg-black/5 dark:hover:bg-white/10">Minimal style</summary>
            <div className="px-2 pb-4 text-sm text-foreground/80">Clean, low contrast.</div>
          </details>
        </div>
      </ExampleCard>
    </div>
  );
}

