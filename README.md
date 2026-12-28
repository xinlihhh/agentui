# AgentUI

Give people a place to inspect an agent's work before it ships. Copy the React source into your app and connect your own approval, usage and run data.

[Live demo](https://agentui.jiree.workers.dev) · [shadcn registry](https://agentui.jiree.workers.dev/registry.json) · [Remote MCP](https://agentui.jiree.workers.dev/mcp)

| Example | What you can try |
| --- | --- |
| [Agent Approval](https://agentui.jiree.workers.dev/#approvals) | Inspect proposed actions and approve or reject them. |
| [Diff Review](https://agentui.jiree.workers.dev/#diff) | Review changes before accepting a patch. |
| [Cost & Token Billing](https://agentui.jiree.workers.dev/#billing) | Inspect token consumption and model costs. |
| [Multi-Agent Run Monitor](https://agentui.jiree.workers.dev/#runs) | Follow a simulated run across agents. |

The examples use sample data. Decisions stay in the browser and reset on reload.

## Install

Run any command in a React + TypeScript project configured for shadcn and Tailwind CSS v4. Each example includes the shared primitives.

```sh
npx shadcn@latest add https://agentui.jiree.workers.dev/r/agent-approval.json
npx shadcn@latest add https://agentui.jiree.workers.dev/r/diff-review.json
npx shadcn@latest add https://agentui.jiree.workers.dev/r/cost-billing.json
npx shadcn@latest add https://agentui.jiree.workers.dev/r/run-monitor.json
```

For just Button, Heading, Panel and Status, run `npx shadcn@latest add https://agentui.jiree.workers.dev/r/agent-ui.json`. To mount a page, use `export { default } from "@/components/diff-review"` in your route.

## Connect your assistant

The public MCP server uses Streamable HTTP and needs no sign-in. Ask for `list_components`, then call `get_install_command` with `{"name":"diff-review"}`. The tool returns a command for you to run in your app.

### Claude Code

```sh
claude mcp add --transport http agentui https://agentui.jiree.workers.dev/mcp
```

### Cursor

Merge this into `.cursor/mcp.json`.

```json
{
  "mcpServers": {
    "agentui": { "url": "https://agentui.jiree.workers.dev/mcp" }
  }
}
```

## AgentUI Pro

[Buy AgentUI Pro on Whop](https://whop.com/agentui/agentui-pro/) · **$69 Early Bird** or **$149 Regular**, paid once.

Pro adds Approval Inbox, a React component for filtering pending actions by risk, reviewing evidence and sending decisions to your API. It requires notes for rejections and high-risk approvals, prevents duplicate submissions and lets reviewers retry failed requests.

After checkout, open Software in Whop to find your license key. [Download the component](https://agentui.jiree.workers.dev/pro) or [install from the private registry](docs/private-registry-license.md).

The primitives, examples, public registry and MCP server in this repository are free under the [MIT license](LICENSE).

## Develop locally

Use Node.js 26 and npm. Run `npm ci`, then `npm run dev` for the demo. Run `npm test` and `npm run build` to check the project.
Start `npm run registry` and run `npm run verify` in another terminal to test MCP discovery and a clean shadcn installation. Pass a base URL to target a deployed Worker.
