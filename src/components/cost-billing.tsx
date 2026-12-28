"use client";
import { useState } from "react";
import { Panel, Heading, Button } from "@/components/ui/agent-ui";
const usage = [
  ["Release", 420000, 87000],
  ["Support", 285000, 62000],
  ["Insights", 175000, 34000],
  ["Reliability", 96000, 12000],
] as const;
export const charge = (input: number, output: number) =>
  (input * 3 + output * 15) / 1e6;
const money = (n: number) => "$" + n.toFixed(2);
export default function CostBilling() {
  const [week, set] = useState(true);
  const rows = usage.map(([agent, i, o]) => {
    const input = week ? i : i / 10,
      output = week ? o : o / 10;
    return { agent, input, output, cost: charge(input, output) };
  });
  const total = rows.reduce((n, r) => n + r.cost, 0);
  return (
    <>
      <Heading
        title="Cost & token billing"
        subtitle="Sample rates per million tokens · $3 input · $15 output"
      >
        <div className="flex gap-2">
          <Button primary={!week} onClick={() => set(false)}>
            Today
          </Button>
          <Button primary={week} onClick={() => set(true)}>
            Last 7 days
          </Button>
        </div>
      </Heading>
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {["cost", "input", "output"].map((k, i) => (
          <Panel key={k}>
            <div className="p-5">
              <p className="text-sm text-zinc-500">
                {["Total spend", "Input tokens", "Output tokens"][i]}
              </p>
              <p className="mt-3 text-3xl font-semibold tabular-nums">
                {i === 0
                  ? money(total)
                  : rows
                      .reduce((n, r) => n + (i === 1 ? r.input : r.output), 0)
                      .toLocaleString("en-US")}
              </p>
            </div>
          </Panel>
        ))}
      </div>
      <Panel>
        <h2 className="p-5 font-semibold">Usage by agent</h2>
        <div className="overflow-auto">
          <table className="w-full text-right text-sm whitespace-nowrap tabular-nums">
            <thead className="bg-zinc-50 text-zinc-500">
              <tr>
                {["Agent", "Input", "Output", "Spend", "Share"].map((t) => (
                  <th className="p-4 first:text-left font-medium" key={t}>
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.agent} className="border-t border-zinc-100">
                  <td className="p-4 text-left font-medium">{r.agent}</td>
                  <td className="p-4">{r.input.toLocaleString("en-US")}</td>
                  <td className="p-4">{r.output.toLocaleString("en-US")}</td>
                  <td className="p-4">{money(r.cost)}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3 justify-end">
                      <div className="w-24 bg-indigo-50 rounded">
                        <div
                          className="h-2 rounded bg-indigo-500"
                          style={{ width: (r.cost / total) * 100 + "%" }}
                        />
                      </div>
                      {Math.round((r.cost / total) * 100)}%
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
