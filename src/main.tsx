import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import {
  Layers,
  ShieldCheck,
  GitCompare,
  ChartColumn,
  Activity,
} from "lucide-react";
import "@fontsource-variable/inter";
import "./style.css";
import Approval from "./components/agent-approval";
import Diff from "./components/diff-review";
import Billing from "./components/cost-billing";
import Monitor from "./components/run-monitor";
const pages = [
  ["approvals", "Approvals", ShieldCheck, Approval],
  ["diff", "Diff review", GitCompare, Diff],
  ["billing", "Cost & tokens", ChartColumn, Billing],
  ["runs", "Run monitor", Activity, Monitor],
] as const;
function App() {
  const [hash, set] = useState(location.hash);
  useEffect(() => {
    const update = () => set(location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const [id, title] = pages.find((p) => "#" + p[0] === hash) ?? pages[0];
  return (
    <div className="min-h-screen md:grid md:grid-cols-[224px_1fr]">
      <aside className="bg-white border-r border-zinc-200 p-4">
        <div className="flex items-center gap-2 px-2 py-3 font-bold tracking-tight text-xl">
          <Layers className="text-indigo-600" />
          AgentUI
        </div>
        <p className="hidden md:block mt-9 mb-3 px-3 uppercase text-[11px] font-semibold tracking-widest text-zinc-400">
          Workspace
        </p>
        <nav className="flex overflow-auto md:flex-col gap-1">
          {pages.map(([slug, label, Icon]) => (
            <a
              key={slug}
              href={"#" + slug}
              aria-current={slug === id ? "page" : undefined}
              className="flex items-center gap-3 text-sm font-medium p-3 rounded-lg whitespace-nowrap text-zinc-600 aria-current:bg-indigo-50 aria-current:text-indigo-700 hover:bg-zinc-50"
            >
              <Icon size={17} />
              {label}
            </a>
          ))}
        </nav>
      </aside>
      <main className="min-w-0">
        <div className="border-b border-zinc-200 px-6 py-5 text-sm bg-white flex gap-3">
          <span className="text-zinc-500">Operations</span> / {title}
          <span className="ml-auto text-xs text-zinc-500">Local demo</span>
        </div>
        <div className="max-w-6xl mx-auto p-5 lg:p-10">
          {pages.map(([slug, , , Page]) =>
            slug === "runs" && id !== slug ? null : (
              <div key={slug} hidden={slug !== id}>
                <Page />
              </div>
            ),
          )}
        </div>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
