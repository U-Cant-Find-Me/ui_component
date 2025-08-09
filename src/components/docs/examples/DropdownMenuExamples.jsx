import { ExampleCard } from "./common";

export default function DropdownMenuExamples() {
  return (
    <ExampleCard title="Menu (static)" code={`<div className=\"relative inline-block\">\n  <button className=\"rounded-md border px-3 py-1.5 text-sm\">Open menu</button>\n  <div className=\"absolute z-10 mt-2 w-48 rounded-md border bg-white p-1 text-sm\">\n    <div className=\"rounded px-2 py-1 hover:bg-black/5\">Profile</div>\n    <div className=\"rounded px-2 py-1 hover:bg-black/5\">Settings</div>\n    <div className=\"my-1 h-px bg-black/10\" />\n    <div className=\"rounded px-2 py-1 hover:bg-black/5\">Sign out</div>\n  </div>\n</div>`}>
      <div className="relative inline-block">
        <button className="rounded-md border border-black/15 dark:border-white/15 px-3 py-1.5 text-sm">Open menu</button>
        <div className="absolute z-10 mt-2 w-48 rounded-md border border-black/10 dark:border-white/10 bg-white p-1 dark:bg-neutral-900 text-sm">
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Profile</div>
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Settings</div>
          <div className="my-1 h-px bg-black/10 dark:bg-white/10" />
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Sign out</div>
        </div>
      </div>
    </ExampleCard>
  );
}

