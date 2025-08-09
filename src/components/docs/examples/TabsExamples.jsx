import { ExampleCard } from "./common";

export default function TabsExamples() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ExampleCard title="Underlined" code={`<div className="flex gap-6 border-b border-black/10">
  <button className="px-1 py-2 text-sm font-medium border-b-2 border-transparent">Account</button>
  <button className="px-1 py-2 text-sm font-medium border-b-2 border-indigo-500 text-indigo-600">Profile</button>
  <button className="px-1 py-2 text-sm font-medium border-b-2 border-transparent">Billing</button>
</div>`}>
        <div>
          <div className="flex gap-6 border-b border-black/10 dark:border-white/10">
            <button className="px-1 py-2 text-sm font-medium border-b-2 border-transparent">Account</button>
            <button className="px-1 py-2 text-sm font-medium border-b-2 border-indigo-500 text-indigo-600">Profile</button>
            <button className="px-1 py-2 text-sm font-medium border-b-2 border-transparent">Billing</button>
          </div>
          <div className="mt-3 text-sm text-foreground/70">Tab content preview</div>
        </div>
      </ExampleCard>

      <ExampleCard title="Pills" code={`<div className="flex gap-2">
  <button className="rounded-full bg-black/5 px-3 py-1.5 text-sm">General</button>
  <button className="rounded-full bg-foreground text-background px-3 py-1.5 text-sm">Settings</button>
  <button className="rounded-full bg-black/5 px-3 py-1.5 text-sm">Security</button>
</div>`}>
        <div className="flex gap-2">
          <button className="rounded-full bg-black/5 dark:bg-white/10 px-3 py-1.5 text-sm">General</button>
          <button className="rounded-full bg-foreground text-background px-3 py-1.5 text-sm">Settings</button>
          <button className="rounded-full bg-black/5 dark:bg-white/10 px-3 py-1.5 text-sm">Security</button>
        </div>
      </ExampleCard>

      <ExampleCard title="Contained" code={`<div className="inline-flex gap-1 rounded-md border border-black/10 p-1 text-sm">
  <button className="rounded px-2 py-1">Overview</button>
  <button className="rounded bg-black/5 px-2 py-1">Details</button>
  <button className="rounded px-2 py-1">Reviews</button>
</div>`}>
        <div className="inline-flex gap-1 rounded-md border border-black/10 dark:border-white/10 p-1 text-sm">
          <button className="rounded px-2 py-1">Overview</button>
          <button className="rounded bg-black/5 px-2 py-1 dark:bg-white/10">Details</button>
          <button className="rounded px-2 py-1">Reviews</button>
        </div>
      </ExampleCard>

      <ExampleCard title="Vertical" code={`<div className="flex gap-4">
  <div className="flex w-40 flex-col gap-1 text-sm">
    <button className="rounded px-2 py-1 text-left">Account</button>
    <button className="rounded bg-black/5 px-2 py-1 text-left">Profile</button>
    <button className="rounded px-2 py-1 text-left">Billing</button>
  </div>
  <div className="flex-1 text-sm text-foreground/70">Panel content</div>
</div>`}>
        <div className="flex gap-4">
          <div className="flex w-40 flex-col gap-1 text-sm">
            <button className="rounded px-2 py-1 text-left">Account</button>
            <button className="rounded bg-black/5 px-2 py-1 text-left dark:bg-white/10">Profile</button>
            <button className="rounded px-2 py-1 text-left">Billing</button>
          </div>
          <div className="flex-1 text-sm text-foreground/70">Panel content</div>
        </div>
      </ExampleCard>
    </div>
  );
}

