"use client";
import { useState } from "react";
import { Button, Panel, Heading, Status } from "@/components/ui/agent-ui";
const files = [
  {
    path: "src/retry.ts",
    lines: [
      " export const retry = {",
      "-  attempts: 1,",
      "+  attempts: 3,",
      "+  delayMs: 250,",
      " }",
    ],
  },
  {
    path: "tests/retry.test.ts",
    lines: [
      ' test("retry policy", () => {',
      "-  expect(retry.attempts).toBe(1)",
      "+  expect(retry.attempts).toBe(3)",
      "+  expect(retry.delayMs).toBe(250)",
      " })",
    ],
  },
];
export default function DiffReview() {
  const [decisions, set] = useState<Record<string, string>>({}),
    [only, toggle] = useState(false);
  return (
    <>
      <Heading
        title="Diff review"
        subtitle="Patch #284 · Reliability agent · Improve checkout retries"
      >
        <Button aria-pressed={only} onClick={() => toggle(!only)}>
          {only ? "Show context" : "Changes only"}
        </Button>
      </Heading>
      <div className="space-y-5">
        <p className="text-sm" role="status">
          {Object.keys(decisions).length} of {files.length} files reviewed
        </p>
        {files.map(({ path, lines }) => {
          let a = 0,
            b = 0;
          return (
            <Panel key={path}>
              <div className="p-4 flex flex-wrap gap-3 items-center">
                <code className="mr-auto">{path}</code>
                <span className="text-emerald-700">+2</span>
                <span className="text-rose-700">−1</span>
                <Status
                  tone={
                    decisions[path] === "Accepted"
                      ? "good"
                      : decisions[path]
                        ? "bad"
                        : "neutral"
                  }
                >
                  {decisions[path] || "Unreviewed"}
                </Status>
              </div>
              <pre className="overflow-auto text-sm py-3">
                {lines.map((line, i) => {
                  const add = line[0] === "+",
                    del = line[0] === "-",
                    old = add ? "" : ++a,
                    next = del ? "" : ++b;
                  return only && !add && !del ? null : (
                    <div
                      key={i}
                      className={
                        "w-max min-w-full py-1 pr-5 " +
                        (add
                          ? "bg-emerald-50 text-emerald-900"
                          : del
                            ? "bg-rose-50 text-rose-900"
                            : "")
                      }
                    >
                      <span className="inline-block w-20 text-center text-zinc-500">
                        {String(old).padStart(2)} {String(next).padStart(2)}
                      </span>
                      {line}
                    </div>
                  );
                })}
              </pre>
              <div className="flex justify-end gap-2 p-4">
                <Button
                  onClick={() =>
                    set({ ...decisions, [path]: "Changes requested" })
                  }
                >
                  Request changes
                </Button>
                <Button
                  primary
                  onClick={() => set({ ...decisions, [path]: "Accepted" })}
                >
                  Accept file
                </Button>
              </div>
            </Panel>
          );
        })}
      </div>
    </>
  );
}
