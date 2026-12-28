"use client";
import { useState } from "react";
import { Check, X, Terminal, Database, Mail, ShieldAlert } from "lucide-react";
import { Button, Panel, Status, Heading } from "@/components/ui/agent-ui";
const requests = [
  {
    name: "Deploy checkout service",
    agent: "Release agent",
    icon: Terminal,
    risk: "High",
    scope: "Production",
    action: "deploy.service",
    input: { service: "checkout-api", version: "v2.8.4", region: "us-east-1" },
    reason:
      "The release passed all 42 checks. Deploy the payment retry fix to production.",
    impact: "Replaces the live checkout service across three instances.",
  },
  {
    name: "Export customer records",
    agent: "Insights agent",
    icon: Database,
    risk: "High",
    scope: "Warehouse",
    action: "data.export",
    input: { table: "customers", columns: ["id", "plan"], limit: 500 },
    reason: "Prepare a sample for the retention report.",
    impact: "Copies 500 customer records into the analytics workspace.",
  },
  {
    name: "Send weekly digest",
    agent: "Support agent",
    icon: Mail,
    risk: "Medium",
    scope: "Support",
    action: "mail.send",
    input: { template: "digest", audience: "support", recipients: 12 },
    reason: "Share the weekly ticket summary with the team.",
    impact: "Sends an email to 12 team members.",
  },
];
export default function AgentApproval() {
  const [selected, select] = useState(0),
    [results, set] = useState<Record<number, string>>({});
  const r = requests[selected],
    result = results[selected];
  return (
    <>
      <Heading
        title="Action approvals"
        subtitle="Review agent requests before they change your workspace."
      >
        <Status tone="warn">
          {requests.length - Object.keys(results).length} pending
        </Status>
      </Heading>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(270px,2fr)_3fr]">
        <Panel>
          <h2 className="p-5 font-semibold">Request queue</h2>
          {requests.map(({ name, agent, icon: Icon, risk }, i) => (
            <button
              key={name}
              aria-pressed={selected === i}
              onClick={() => select(i)}
              className="w-full text-left flex gap-3 p-5 cursor-pointer hover:bg-zinc-50 aria-pressed:bg-indigo-50/70 aria-pressed:shadow-[inset_3px_0_#4f46e5]"
            >
              <span className="border border-zinc-200 bg-white rounded-lg p-2 self-start">
                <Icon size={17} />
              </span>
              <span>
                <strong className="block text-sm font-semibold">{name}</strong>
                <span className="block text-xs my-2 text-zinc-500">
                  {agent}
                </span>
                <Status
                  tone={
                    results[i] ? "neutral" : risk === "High" ? "bad" : "warn"
                  }
                >
                  {results[i] || risk + " risk"}
                </Status>
              </span>
            </button>
          ))}
        </Panel>
        <Panel>
          <div className="p-6">
            <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
              <span className="font-mono">REQ-{1048 - selected}</span>
              <Status
                tone={result === "Approved" ? "good" : result ? "bad" : "warn"}
              >
                {result || "Pending review"}
              </Status>
            </div>
            <h2 className="mt-4 text-xl font-semibold tracking-tight">
              {r.name}
            </h2>
            <p className="text-sm text-zinc-500 mt-1">
              {r.agent} · {r.scope}
            </p>
          </div>
          <div className="p-6 space-y-5 text-sm">
            <div>
              <h3 className="font-semibold mb-2">Agent rationale</h3>
              <p className="text-zinc-600 leading-6">{r.reason}</p>
            </div>
            <div className="rounded-lg bg-[#191b26] text-zinc-100 overflow-auto">
              <div className="px-4 py-3 text-indigo-200 border-b border-white/10 font-mono">
                {r.action}
              </div>
              <pre className="p-4 text-xs leading-6">
                {JSON.stringify(r.input, null, 2)}
              </pre>
            </div>
            <div className="flex items-start gap-3 bg-amber-50 text-amber-900 p-4 rounded-lg">
              <ShieldAlert className="shrink-0" size={18} />
              {r.impact}
            </div>
          </div>
          <div className="flex justify-end gap-3 p-5">
            {["Reject", "Approve"].map((v, i) => (
              <Button
                key={v}
                primary={!!i}
                disabled={!!result}
                onClick={() =>
                  set({ ...results, [selected]: i ? "Approved" : "Rejected" })
                }
              >
                {i ? <Check size={16} /> : <X size={16} />}
                {v}
              </Button>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
