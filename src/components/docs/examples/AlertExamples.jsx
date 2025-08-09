import { ExampleCard } from "./common";

export default function AlertExamples() {
  return (
    <div className="grid grid-cols-1 gap-3">
      <ExampleCard title="Info" code={`<div className="rounded-md border border-blue-500/30 bg-blue-500/10 p-4">
  <div className="font-medium">Info</div>
  <div className="text-sm text-foreground/80 mt-1">General information message.</div>
</div>`}>
        <div className="rounded-md border border-blue-500/30 bg-blue-500/10 p-4">
          <div className="font-medium">Info</div>
          <div className="text-sm text-foreground/80 mt-1">General information message.</div>
        </div>
      </ExampleCard>
      <ExampleCard title="Success" code={`<div className="rounded-md border border-green-500/30 bg-green-500/10 p-4">
  <div className="font-medium">Success</div>
  <div className="text-sm text-foreground/80 mt-1">Everything worked as expected.</div>
</div>`}>
        <div className="rounded-md border border-green-500/30 bg-green-500/10 p-4">
          <div className="font-medium">Success</div>
          <div className="text-sm text-foreground/80 mt-1">Everything worked as expected.</div>
        </div>
      </ExampleCard>
      <ExampleCard title="Warning" code={`<div className="rounded-md border border-amber-500/30 bg-amber-500/10 p-4">
  <div className="font-medium">Warning</div>
  <div className="text-sm text-foreground/80 mt-1">Be careful with this action.</div>
</div>`}>
        <div className="rounded-md border border-amber-500/30 bg-amber-500/10 p-4">
          <div className="font-medium">Warning</div>
          <div className="text-sm text-foreground/80 mt-1">Be careful with this action.</div>
        </div>
      </ExampleCard>
      <ExampleCard title="Error" code={`<div className="rounded-md border border-red-500/30 bg-red-500/10 p-4">
  <div className="font-medium">Error</div>
  <div className="text-sm text-foreground/80 mt-1">Something went wrong.</div>
</div>`}>
        <div className="rounded-md border border-red-500/30 bg-red-500/10 p-4">
          <div className="font-medium">Error</div>
          <div className="text-sm text-foreground/80 mt-1">Something went wrong.</div>
        </div>
      </ExampleCard>
      <ExampleCard title="Muted" code={`<div className="rounded-md border border-black/10 bg-black/5 p-4 dark:border-white/10 dark:bg-white/10">
  <div className="font-medium">Note</div>
  <div className="text-sm text-foreground/80 mt-1">Low-emphasis contextual hint.</div>
</div>`}>
        <div className="rounded-md border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/10 p-4">
          <div className="font-medium">Note</div>
          <div className="text-sm text-foreground/80 mt-1">Low-emphasis contextual hint.</div>
        </div>
      </ExampleCard>
    </div>
  );
}

