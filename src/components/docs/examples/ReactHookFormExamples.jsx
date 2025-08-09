import { ExampleCard } from "./common";

export default function ReactHookFormExamples() {
  return (
    <ExampleCard title="Form (static)">
      <form className="grid gap-3">
        <label className="text-sm">Email<input className="mt-1 w-full rounded-md border border-black/15 dark:border-white/15 bg-transparent px-3 py-2 outline-none" placeholder="you@example.com" /></label>
        <label className="text-sm">Password<input type="password" className="mt-1 w-full rounded-md border border-black/15 dark:border-white/15 bg-transparent px-3 py-2 outline-none" placeholder="••••••••" /></label>
        <button className="mt-1 w-fit rounded-md bg-foreground px-4 py-2 text-sm text-background">Submit</button>
      </form>
    </ExampleCard>
  );
}

