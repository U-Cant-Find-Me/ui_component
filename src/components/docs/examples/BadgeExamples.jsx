import { ExampleCard } from "./common";

export default function BadgeExamples() {
  const Badge = ({ className, children }) => (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>{children}</span>
  );
  return (
    <div className="grid grid-cols-1 gap-4">
      <ExampleCard title="Neutral" code={`<span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-black/10 dark:bg-white/10">Badge</span>`}>
        <Badge className="bg-black/10 dark:bg-white/10 text-foreground">Badge</Badge>
      </ExampleCard>
      <ExampleCard title="Primary" code={`<span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-indigo-600 text-white">Badge</span>`}>
        <Badge className="bg-indigo-600 text-white">Badge</Badge>
      </ExampleCard>
      <ExampleCard title="Outline" code={`<span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border border-black/20 dark:border-white/20">Badge</span>`}>
        <Badge className="border border-black/20 dark:border-white/20 text-foreground">Badge</Badge>
      </ExampleCard>
      <ExampleCard title="Success" code={`<span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-emerald-600 text-white">Badge</span>`}>
        <Badge className="bg-emerald-600 text-white">Badge</Badge>
      </ExampleCard>
    </div>
  );
}

