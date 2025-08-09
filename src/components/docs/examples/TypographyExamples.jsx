import { ExampleCard } from "./common";

export default function TypographyExamples() {
  return (
    <div className="grid gap-4">
      <ExampleCard title="Headings" code={`<div>\n  <h1 className=\"text-3xl font-bold\">H1 Heading</h1>\n  <h2 className=\"text-2xl font-semibold\">H2 Heading</h2>\n  <h3 className=\"text-xl font-semibold\">H3 Heading</h3>\n</div>`}>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">H1 Heading</h1>
          <h2 className="text-2xl font-semibold">H2 Heading</h2>
          <h3 className="text-xl font-semibold">H3 Heading</h3>
        </div>
      </ExampleCard>
      <ExampleCard title="Body" code={`<p className=\"text-sm text-foreground/80\">Body text with subtle contrast for comfortable reading.</p>`}>
        <p className="text-sm text-foreground/80">Body text with subtle contrast for comfortable reading.</p>
      </ExampleCard>
      <ExampleCard title="List" code={`<ul className=\"ml-5 list-disc text-sm\">\n  <li>Accessible</li>\n  <li>Composable</li>\n  <li>Customizable</li>\n</ul>`}>
        <ul className="ml-5 list-disc text-sm text-foreground/80">
          <li>Accessible</li>
          <li>Composable</li>
          <li>Customizable</li>
        </ul>
      </ExampleCard>
      <ExampleCard title="Muted" code={`<p className=\"text-sm text-foreground/60\">Muted helper text goes here.</p>`}>
        <p className="text-sm text-foreground/60">Muted helper text goes here.</p>
      </ExampleCard>
    </div>
  );
}

