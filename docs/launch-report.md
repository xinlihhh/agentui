# AgentUI launch report

D1 was December 28, 2026. The launch used the Cloudflare Workers Free plan and cost $0. No card, payout account, identity document or paid plan was added.

## Public release

- [MIT repository](https://github.com/xinlihhh/agentui)
- [Interactive demo](https://agentui.jiree.workers.dev/) and [health check](https://agentui.jiree.workers.dev/health)
- [Registry](https://agentui.jiree.workers.dev/registry.json) and [example block](https://agentui.jiree.workers.dev/r/agent-approval.json)
- [Streamable HTTP MCP](https://agentui.jiree.workers.dev/mcp) accepts client POST requests without sign-in.
- [Whop store](https://whop.com/agentui/) and [product directory](https://whop.com/agentui/products/)
- [AgentUI Pro](https://whop.com/agentui/agentui-pro/) and [download page](https://agentui.jiree.workers.dev/pro)
- [Private registry item](https://agentui.jiree.workers.dev/r/pro/approval-inbox.json) requires a license.

## Checks

```sh
base=https://agentui.jiree.workers.dev
for path in / /health /registry.json /r/agent-approval.json /pro /r/pro/approval-inbox.json
do
  curl -sS -o /dev/null -w '%{http_code}\n' "$base$path"
done
curl -sS -o /dev/null -w '%{http_code}\n' -H "X-License-Key: $(openssl rand -hex 18)" "$base/r/pro/approval-inbox.json"
npm run verify -- "$base"
curl -q -fsSL -o /dev/null -w '%{http_code}\n' https://whop.com/agentui/
curl -q -fsSL -o /dev/null -w '%{http_code}\n' https://whop.com/agentui/agentui-pro/
```

The first five endpoints returned 200. The private item returned 401 without a key and 403 with an unknown key. Private responses disable caching. The official MCP SDK discovered two tools, read five items and obtained their installation commands. The verification script ran the following in a temporary shadcn project.

```sh
npx shadcn@latest add -y "$base/r/agent-approval.json" "$base/r/diff-review.json" "$base/r/cost-billing.json" "$base/r/run-monitor.json"
tsc --noEmit
```

The CLI installed four pages and one shared file. TypeScript passed. The production build and ten original tests passed. A separate private component test covered required notes, duplicate submissions and retry after a failed decision. Claude Code and Cursor were not run directly.

## Distribution

- [Awesome shadcn/ui submission](https://www.shadcn.io/awesome/submit) directed us to the [contact form](https://www.shadcn.io/dashboard/contact). One English submission with the demo, registry and repository received “Message sent”. Human review is pending. No public receipt URL appeared.
- [Glama Add Server](https://glama.ai/mcp/servers) requires sign-in. [GitHub Mobile verification](https://github.com/sessions/two-factor/mobile) timed out. No submission was sent. Resume from Glama when the account owner is available.

## Whop and fulfillment

The anonymous store and product requests both returned 200. The Products tab links to AgentUI Pro. The signed-out price picker showed “Early Bird — $69.00 one-time purchase” and “Regular — $149.00 one-time purchase”. The extra 20% discount and affiliate commission are off.

The [Whop Software app](https://docs.whop.com/developer/payments/sell-software-with-license-keys) is restricted to AgentUI Pro. Its Approval Inbox download points to the Worker. The account credential has only Read members. Both Worker settings were supplied through Wrangler secrets. The Worker checks the license, product and membership status with Whop. The private component is bundled separately from the MIT source. A deployment built from the public repository alone cannot serve that component.

No purchase was made. Live payment, automatic issuance after payment, a valid customer's download and payout eligibility remain unverified. The seller dashboard showed an account verification task, which did not block publication.
