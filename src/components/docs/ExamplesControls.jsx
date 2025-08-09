"use client";

import { useMemo, useState } from "react";

export default function ExamplesControls({ code }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const prettyCode = useMemo(() => code?.trim() ?? "// No code available", [code]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prettyCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      // noop
    }
  }

  return (
    <div className="flex items-center justify-end gap-2">
      <button
        type="button"
        className="rounded-md border border-black/10 dark:border-white/10 bg-black/5 px-3 py-1.5 text-sm hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15"
        onClick={() => setOpen(false)}
      >
        Preview
      </button>
      <button
        type="button"
        className="rounded-md bg-foreground px-3 py-1.5 text-sm text-background hover:opacity-90"
        onClick={() => setOpen(true)}
      >
        Code
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute left-1/2 top-1/2 w-[min(92vw,900px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl dark:border-white/10 dark:bg-neutral-900">
            <div className="flex items-center justify-between border-b border-black/10 px-4 py-2 dark:border-white/10">
              <div className="text-sm font-medium">Example Code</div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-md border border-black/10 px-2 py-1 text-xs hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md border border-black/10 px-2 py-1 text-xs hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="max-h-[70vh] overflow-auto p-4">
              <pre className="whitespace-pre-wrap text-sm leading-6"><code>{prettyCode}</code></pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

