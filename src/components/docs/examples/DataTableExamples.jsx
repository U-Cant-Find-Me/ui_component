import { ExampleCard } from "./common";

export default function DataTableExamples() {
  return (
    <ExampleCard
      title="Table (static)"
      code={`<div className=\"overflow-x-auto\">\n  <table className=\"w-full text-left text-sm\">\n    <thead>\n      <tr className=\"border-b\">\n        <th className=\"px-3 py-2\">Name</th>\n        <th className=\"px-3 py-2\">Title</th>\n        <th className=\"px-3 py-2\">Status</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr className=\"border-b\">\n        <td className=\"px-3 py-2\">Jane</td>\n        <td className=\"px-3 py-2\">Engineer</td>\n        <td className=\"px-3 py-2\"><span className=\"rounded-full bg-emerald-500/15 px-2 py-0.5\">Active</span></td>\n      </tr>\n      <tr>\n        <td className=\"px-3 py-2\">John</td>\n        <td className=\"px-3 py-2\">Designer</td>\n        <td className=\"px-3 py-2\"><span className=\"rounded-full bg-amber-500/15 px-2 py-0.5\">Pending</span></td>\n      </tr>\n    </tbody>\n  </table>\n</div>`}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-black/10 dark:border-white/10">
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Title</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-black/10 dark:border-white/10">
              <td className="px-3 py-2">Jane</td>
              <td className="px-3 py-2">Engineer</td>
              <td className="px-3 py-2"><span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">Active</span></td>
            </tr>
            <tr>
              <td className="px-3 py-2">John</td>
              <td className="px-3 py-2">Designer</td>
              <td className="px-3 py-2"><span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-amber-700 dark:text-amber-300">Pending</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </ExampleCard>
  );
}

