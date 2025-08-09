import { ExampleCard } from "./common";

export default function AlertDialogExamples() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard
        title="Confirm delete"
        code={`<div className=\"relative\">\n  <div className=\"absolute inset-0 bg-black/40\" />\n  <div className=\"relative mx-auto w-full max-w-sm rounded-lg border bg-white p-4\">\n    <div className=\"text-lg font-semibold\">Delete item?</div>\n    <p className=\"mt-2 text-sm text-foreground/70\">This action cannot be undone.</p>\n    <div className=\"mt-4 flex justify-end gap-2\">\n      <button className=\"rounded-md border px-3 py-1.5 text-sm\">Cancel</button>\n      <button className=\"rounded-md bg-red-600 px-3 py-1.5 text-sm text-white\">Delete</button>\n    </div>\n  </div>\n</div>`}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-lg bg-black/40" />
          <div className="relative mx-auto w-full max-w-sm rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-900 p-4">
            <div className="text-lg font-semibold">Delete item?</div>
            <p className="mt-2 text-sm text-foreground/70">This action cannot be undone.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button className="rounded-md border border-black/15 dark:border-white/15 px-3 py-1.5 text-sm">Cancel</button>
              <button className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white">Delete</button>
            </div>
          </div>
        </div>
      </ExampleCard>

      <ExampleCard
        title="Info"
        code={`<div className=\"relative\">\n  <div className=\"absolute inset-0 bg-black/40\" />\n  <div className=\"relative mx-auto w-full max-w-sm rounded-lg border bg-white p-4\">\n    <div className=\"text-lg font-semibold\">Heads up!</div>\n    <p className=\"mt-2 text-sm\">This is an informational alert dialog.</p>\n    <div className=\"mt-4 flex justify-end gap-2\">\n      <button className=\"rounded-md bg-foreground px-3 py-1.5 text-sm text-background\">Okay</button>\n    </div>\n  </div>\n</div>`}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-lg bg-black/40" />
          <div className="relative mx-auto w-full max-w-sm rounded-lg border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-neutral-900">
            <div className="text-lg font-semibold">Heads up!</div>
            <p className="mt-2 text-sm">This is an informational alert dialog.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button className="rounded-md bg-foreground px-3 py-1.5 text-sm text-background">Okay</button>
            </div>
          </div>
        </div>
      </ExampleCard>

      <ExampleCard
        title="Form"
        code={`<div className=\"relative\">\n  <div className=\"absolute inset-0 bg-black/40\" />\n  <div className=\"relative mx-auto w-full max-w-sm rounded-lg border bg-white p-4\">\n    <div className=\"text-lg font-semibold\">Invite user</div>\n    <div className=\"mt-3 space-y-2 text-sm\">\n      <input className=\"w-full rounded border px-3 py-2\" placeholder=\"Email\" />\n    </div>\n    <div className=\"mt-4 flex justify-end gap-2\">\n      <button className=\"rounded-md border px-3 py-1.5 text-sm\">Cancel</button>\n      <button className=\"rounded-md bg-foreground px-3 py-1.5 text-sm text-background\">Send</button>\n    </div>\n  </div>\n</div>`}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-lg bg-black/40" />
          <div className="relative mx-auto w-full max-w-sm rounded-lg border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-neutral-900">
            <div className="text-lg font-semibold">Invite user</div>
            <div className="mt-3 space-y-2 text-sm">
              <input className="w-full rounded border border-black/15 bg-transparent px-3 py-2 dark:border-white/15" placeholder="Email" />
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button className="rounded-md border border-black/15 px-3 py-1.5 text-sm dark:border-white/15">Cancel</button>
              <button className="rounded-md bg-foreground px-3 py-1.5 text-sm text-background">Send</button>
            </div>
          </div>
        </div>
      </ExampleCard>

      <ExampleCard
        title="Destructive"
        code={`<div className=\"relative\">\n  <div className=\"absolute inset-0 bg-black/40\" />\n  <div className=\"relative mx-auto w-full max-w-sm rounded-lg border bg-white p-4\">\n    <div className=\"text-lg font-semibold text-red-600\">Danger zone</div>\n    <p className=\"mt-2 text-sm\">This will permanently remove data.</p>\n    <div className=\"mt-4 flex justify-end gap-2\">\n      <button className=\"rounded-md border px-3 py-1.5 text-sm\">Cancel</button>\n      <button className=\"rounded-md bg-red-600 px-3 py-1.5 text-sm text-white\">Confirm</button>\n    </div>\n  </div>\n</div>`}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-lg bg-black/40" />
          <div className="relative mx-auto w-full max-w-sm rounded-lg border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-neutral-900">
            <div className="text-lg font-semibold text-red-600">Danger zone</div>
            <p className="mt-2 text-sm">This will permanently remove data.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button className="rounded-md border border-black/15 px-3 py-1.5 text-sm dark:border-white/15">Cancel</button>
              <button className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white">Confirm</button>
            </div>
          </div>
        </div>
      </ExampleCard>
    </div>
  );
}

