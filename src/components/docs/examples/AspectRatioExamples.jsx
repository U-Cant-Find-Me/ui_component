import { ExampleCard } from "./common";

export default function AspectRatioExamples() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard title="16:9" code={`<div className="relative w-full rounded-md border" style={{ paddingTop: '56.25%' }} />`}>
        <div className="relative w-full overflow-hidden rounded-md border border-black/10 dark:border-white/10" style={{paddingTop: "56.25%"}}>
          <div className="absolute inset-0 grid place-items-center text-sm text-foreground/70">16:9</div>
        </div>
      </ExampleCard>
      <ExampleCard title="1:1" code={`<div className="relative w-full rounded-md border" style={{ paddingTop: '100%' }} />`}>
        <div className="relative w-full overflow-hidden rounded-md border border-black/10 dark:border-white/10" style={{paddingTop: "100%"}}>
          <div className="absolute inset-0 grid place-items-center text-sm text-foreground/70">1:1</div>
        </div>
      </ExampleCard>
      <ExampleCard title="4:3" code={`<div className="relative w-full rounded-md border" style={{ paddingTop: '75%' }} />`}>
        <div className="relative w-full overflow-hidden rounded-md border border-black/10 dark:border-white/10" style={{paddingTop: "75%"}}>
          <div className="absolute inset-0 grid place-items-center text-sm text-foreground/70">4:3</div>
        </div>
      </ExampleCard>
      <ExampleCard title="21:9" code={`<div className="relative w-full rounded-md border" style={{ paddingTop: '42.85%' }} />`}>
        <div className="relative w-full overflow-hidden rounded-md border border-black/10 dark:border-white/10" style={{paddingTop: "42.85%"}}>
          <div className="absolute inset-0 grid place-items-center text-sm text-foreground/70">21:9</div>
        </div>
      </ExampleCard>
    </div>
  );
}

