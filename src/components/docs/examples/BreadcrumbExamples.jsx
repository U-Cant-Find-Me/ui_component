import { ExampleCard } from "./common";

export default function BreadcrumbExamples() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard title="Slashes" code={`<nav className="flex items-center gap-2 text-sm">
  <a className="hover:underline" href="#">Home</a>
  <span>/</span>
  <a className="hover:underline" href="#">Library</a>
  <span>/</span>
  <span className="font-medium">Data</span>
</nav>`}>
        <nav className="flex items-center gap-2 text-sm">
          <a className="text-foreground/70 hover:underline" href="#">Home</a>
          <span className="opacity-60">/</span>
          <a className="text-foreground/70 hover:underline" href="#">Library</a>
          <span className="opacity-60">/</span>
          <span className="font-medium">Data</span>
        </nav>
      </ExampleCard>
      <ExampleCard title="Arrows" code={`<nav className="flex items-center gap-2 text-sm">
  <a className="hover:underline" href="#">Home</a>
  <span>→</span>
  <a className="hover:underline" href="#">Projects</a>
  <span>→</span>
  <span className="font-medium">Q1</span>
</nav>`}>
        <nav className="flex items-center gap-2 text-sm">
          <a className="text-foreground/70 hover:underline" href="#">Home</a>
          <span className="opacity-60">→</span>
          <a className="text-foreground/70 hover:underline" href="#">Projects</a>
          <span className="opacity-60">→</span>
          <span className="font-medium">Q1</span>
        </nav>
      </ExampleCard>
      <ExampleCard title="Dots" code={`<nav className="flex items-center gap-2 text-sm">
  <a className="hover:underline" href="#">Docs</a>
  <span>·</span>
  <a className="hover:underline" href="#">Guides</a>
  <span>·</span>
  <span className="font-medium">Install</span>
</nav>`}>
        <nav className="flex items-center gap-2 text-sm">
          <a className="text-foreground/70 hover:underline" href="#">Docs</a>
          <span className="opacity-60">·</span>
          <a className="text-foreground/70 hover:underline" href="#">Guides</a>
          <span className="opacity-60">·</span>
          <span className="font-medium">Install</span>
        </nav>
      </ExampleCard>
      <ExampleCard title="Muted" code={`<nav className="flex items-center gap-2 text-sm text-foreground/60">
  <a className="hover:underline" href="#">Root</a>
  <span>/</span>
  <a className="hover:underline" href="#">Section</a>
  <span>/</span>
  <span className="font-medium text-foreground">Page</span>
</nav>`}>
        <nav className="flex items-center gap-2 text-sm text-foreground/60">
          <a className="hover:underline" href="#">Root</a>
          <span>/</span>
          <a className="hover:underline" href="#">Section</a>
          <span>/</span>
          <span className="font-medium text-foreground">Page</span>
        </nav>
      </ExampleCard>
    </div>
  );
}

