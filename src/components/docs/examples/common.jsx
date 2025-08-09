import ExamplesControls from "../ExamplesControls";

export function SectionTitle({ children, code }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h3 className="text-sm font-semibold text-foreground/80">{children}</h3>
      <ExamplesControls code={code} />
    </div>
  );
}

export function ExampleCard({ title, children, code }) {
  return (
    <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
      <SectionTitle code={code}>{title}</SectionTitle>
      <div className="mt-3">{children}</div>
    </div>
  );
}

