"use client";
import { useState, useEffect } from "react";
import { Heading, Button, Status, Panel } from "@/components/ui/agent-ui";
const jobs = [
  ["Planner", "Map dependencies", 0, 3],
  ["Engineer", "Patch retry policy", 3, 12],
  ["Analyst", "Inspect traces", 3, 9],
  ["Reviewer", "Verify changes", 12, 18],
] as const;
export default function RunMonitor() {
  const [time, tick] = useState(6),
    [paused, pause] = useState(false),
    done = time === 18;
  useEffect(() => {
    if (paused || done) return;
    const id = setInterval(() => tick((t) => Math.min(18, t + 1)), 1000);
    return () => clearInterval(id);
  }, [paused, done]);
  const events = jobs
    .flatMap(([name, task, start, end]) => [
      { at: start, msg: name + " started · " + task },
      { at: end, msg: name + " completed · " + task },
    ])
    .filter((e) => e.at <= time)
    .sort((a, b) => b.at - a.at);
  return (
    <>
      <Heading
        title="Multi-agent run"
        subtitle="Run #1048 · Checkout reliability · Simulated playback"
      >
        <Button primary onClick={() => (done ? tick(0) : pause(!paused))}>
          {done ? "Replay" : paused ? "Resume" : "Pause"}
        </Button>
      </Heading>
      <div className="space-y-5">
        <Panel>
          <div className="p-5 flex justify-between">
            <h2 className="font-semibold">Execution timeline</h2>
            <code>{time}s / 18s</code>
          </div>
          {jobs.map(([name, task, start, end]) => (
            <div
              key={name}
              className="grid grid-cols-[1fr_auto] sm:grid-cols-[160px_1fr_100px] items-center gap-4 p-5"
            >
              <div className="text-sm font-medium">
                {name}
                <p className="text-xs text-zinc-500 mt-1">{task}</p>
              </div>
              <div className="relative h-3 bg-zinc-100 rounded col-span-2 sm:col-span-1 max-sm:row-start-2">
                <div
                  className={
                    "absolute rounded h-full " +
                    (time >= end ? "bg-emerald-500" : "bg-indigo-500")
                  }
                  style={{
                    left: (start / 18) * 100 + "%",
                    width:
                      (Math.max(0, Math.min(time, end) - start) / 18) * 100 +
                      "%",
                  }}
                />
              </div>
              <div className="text-right">
                <Status
                  tone={
                    time >= end ? "good" : time < start ? "neutral" : "live"
                  }
                >
                  {time >= end
                    ? "Complete"
                    : time < start
                      ? "Queued"
                      : paused
                        ? "Paused"
                        : "Running"}
                </Status>
              </div>
            </div>
          ))}
        </Panel>
        <Panel>
          <h2 className="font-semibold p-5">Event log</h2>
          {events.map((e) => (
            <div className="p-4 text-sm" key={e.msg}>
              <code className="text-zinc-500 mr-4">
                00:{String(e.at).padStart(2, "0")}
              </code>
              {e.msg}
            </div>
          ))}
        </Panel>
      </div>
    </>
  );
}
