import { ExampleCard } from "./common";

export default function ChartExamples() {
  return (
    <ExampleCard
      title="Bar chart (static)"
      code={`<div className="flex h-32 items-end gap-2">
  <div className="w-8 rounded bg-indigo-500/30" style={{ height: '40%' }} />
  <div className="w-8 rounded bg-indigo-500/50" style={{ height: '70%' }} />
  <div className="w-8 rounded bg-indigo-500/20" style={{ height: '30%' }} />
  <div className="w-8 rounded bg-indigo-500/60" style={{ height: '85%' }} />
</div>`}
    >
      <div className="flex items-end gap-2 h-32">
        <div className="w-8 rounded bg-indigo-500/30" style={{height: "40%"}} />
        <div className="w-8 rounded bg-indigo-500/50" style={{height: "70%"}} />
        <div className="w-8 rounded bg-indigo-500/20" style={{height: "30%"}} />
        <div className="w-8 rounded bg-indigo-500/60" style={{height: "85%"}} />
      </div>
    </ExampleCard>
  );
}

