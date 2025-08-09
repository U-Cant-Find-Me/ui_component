import { ExampleCard } from "./common";

export default function ButtonExamples() {
  const base =
    "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors";
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard
        title="Default"
        code={`<button className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-foreground text-background">
  Button
</button>`}
      >
        <button className={`${base} bg-foreground text-background hover:opacity-90`}>Button</button>
      </ExampleCard>
      <ExampleCard
        title="Secondary"
        code={`<button className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-black/5 dark:bg-white/10 text-foreground">
  Button
</button>`}
      >
        <button className={`${base} bg-black/5 dark:bg-white/10 text-foreground hover:bg-black/10 dark:hover:bg-white/15`}>
          Button
        </button>
      </ExampleCard>
      <ExampleCard
        title="Outline"
        code={`<button className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium border border-black/15 dark:border-white/15">
  Button
</button>`}
      >
        <button className={`${base} border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10`}>
          Button
        </button>
      </ExampleCard>
      <ExampleCard
        title="Ghost"
        code={`<button className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10">
  Button
</button>`}
      >
        <button className={`${base} hover:bg-black/5 dark:hover:bg-white/10`}>Button</button>
      </ExampleCard>
      <ExampleCard
        title="Destructive"
        code={`<button className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-red-600 text-white">
  Delete
</button>`}
      >
        <button className={`${base} bg-red-600 text-white hover:bg-red-600/90`}>Delete</button>
      </ExampleCard>
      <ExampleCard
        title="Success"
        code={`<button className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-emerald-600 text-white">
  Confirm
</button>`}
      >
        <button className={`${base} bg-emerald-600 text-white hover:bg-emerald-600/90`}>Confirm</button>
      </ExampleCard>
    </div>
  );
}

