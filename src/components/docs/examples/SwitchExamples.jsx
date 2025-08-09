import { ExampleCard } from "./common";

export default function SwitchExamples() {
  return (
    <ExampleCard
      title="On/Off"
      code={`<div className=\"flex items-center gap-6\">\n  <div className=\"relative h-6 w-10 rounded-full bg-emerald-500/30\">\n    <div className=\"absolute left-5 top-0.5 h-5 w-5 rounded-full bg-white shadow\" />\n  </div>\n  <div className=\"relative h-6 w-10 rounded-full bg-black/20\">\n    <div className=\"absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow\" />\n  </div>\n</div>`}
    >
      <div className="flex items-center gap-6">
        <div className="relative h-6 w-10 rounded-full bg-emerald-500/30">
          <div className="absolute left-5 top-0.5 h-5 w-5 rounded-full bg-white shadow" />
        </div>
        <div className="relative h-6 w-10 rounded-full bg-black/20 dark:bg-white/20">
          <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow" />
        </div>
      </div>
    </ExampleCard>
  );
}

