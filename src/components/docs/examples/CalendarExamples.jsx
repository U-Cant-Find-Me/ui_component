import { ExampleCard } from "./common";

export default function CalendarExamples() {
  const days = ["Su","Mo","Tu","We","Th","Fr","Sa"];
  const grid = Array.from({ length: 42 }, (_, i) => i + 1);
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard title="Month view (static)" code={`<div className="grid grid-cols-7 gap-1">
  {/* headers + days grid */}
</div>`}>
        <div className="w-full max-w-md">
          <div className="grid grid-cols-7 gap-1 text-xs text-foreground/60">
            {days.map((d) => (
              <div key={d} className="px-2 py-1 text-center">{d}</div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {grid.map((n) => (
              <div key={n} className={`h-8 rounded-md text-center text-xs leading-8 ${n === 18 ? "bg-indigo-600 text-white" : "bg-black/5 dark:bg-white/10"}`}>{(n % 31) + 1}</div>
            ))}
          </div>
        </div>
      </ExampleCard>
      <ExampleCard title="Week view (static)" code={`<div className="grid grid-cols-7 gap-1">
  {/* 7 columns representing a week */}
</div>`}>
        <div className="w-full max-w-md">
          <div className="grid grid-cols-7 gap-1 text-xs text-foreground/60">
            {days.map((d) => (
              <div key={d} className="px-2 py-1 text-center">{d}</div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className={`h-12 rounded-md ${i === 2 ? "bg-indigo-500/10" : "bg-black/5 dark:bg-white/10"}`} />
            ))}
          </div>
        </div>
      </ExampleCard>
      <ExampleCard title="Year overview (static)" code={`<div className="grid grid-cols-4 gap-2">
  {/* 12 month boxes */}
</div>`}>
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-10 rounded bg-black/5 text-center text-xs leading-10 dark:bg-white/10">M{i+1}</div>
          ))}
        </div>
      </ExampleCard>
      <ExampleCard title="Event dots (static)" code={`<div className="grid grid-cols-7 gap-2">
  {/* small dot inside day cells */}
</div>`}>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="h-10 rounded border border-black/10 dark:border-white/10">
              <div className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-indigo-500" />
            </div>
          ))}
        </div>
      </ExampleCard>
    </div>
  );
}

