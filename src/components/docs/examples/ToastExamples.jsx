import { ExampleCard } from "./common";

export default function ToastExamples() {
  return (
    <ExampleCard
      title="Toasts (static)"
      code={`<div className=\"space-y-2\">\n  <div className=\"rounded-md border bg-white p-3 text-sm shadow\">Saved successfully</div>\n  <div className=\"rounded-md border bg-white p-3 text-sm shadow\">Warning: action needed</div>\n</div>`}
    >
      <div className="space-y-2">
        <div className="rounded-md border border-black/10 dark:border-white/10 bg-white p-3 text-sm shadow dark:bg-neutral-900">Saved successfully</div>
        <div className="rounded-md border border-black/10 dark:border-white/10 bg-white p-3 text-sm shadow dark:bg-neutral-900">Warning: action needed</div>
      </div>
    </ExampleCard>
  );
}

