import { ExampleCard } from "./common";

export default function NavigationMenuExamples() {
  return (
    <ExampleCard
      title="Tabs-like"
      code={`<div className=\"flex gap-4 text-sm\">\n  <a className=\"border-b-2 border-transparent px-1 py-2\">Overview</a>\n  <a className=\"border-b-2 border-indigo-500 px-1 py-2 text-indigo-600\">Features</a>\n  <a className=\"border-b-2 border-transparent px-1 py-2\">Pricing</a>\n</div>`}
    >
      <div className="flex gap-4 text-sm">
        <a className="border-b-2 border-transparent px-1 py-2">Overview</a>
        <a className="border-b-2 border-indigo-500 px-1 py-2 text-indigo-600">Features</a>
        <a className="border-b-2 border-transparent px-1 py-2">Pricing</a>
      </div>
    </ExampleCard>
  );
}

