import { ExampleCard } from "./common";

export default function SidebarExamples() {
  return (
    <ExampleCard
      title="Nav (static)"
      code={`<aside className=\"w-60 rounded-md border p-3\">\n  <div className=\"text-xs uppercase tracking-wider\">Menu</div>\n  <div className=\"mt-2 space-y-1 text-sm\">\n    <div className=\"rounded px-2 py-1 hover:bg-black/5\">Dashboard</div>\n    <div className=\"rounded px-2 py-1 hover:bg-black/5\">Projects</div>\n    <div className=\"rounded px-2 py-1 hover:bg-black/5\">Settings</div>\n  </div>\n</aside>`}
    >
      <div className="w-60 rounded-md border border-black/10 dark:border-white/10 p-3">
        <div className="text-xs uppercase tracking-wider text-foreground/60">Menu</div>
        <div className="mt-2 space-y-1 text-sm">
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Dashboard</div>
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Projects</div>
          <div className="rounded px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">Settings</div>
        </div>
      </div>
    </ExampleCard>
  );
}

