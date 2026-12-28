# Private registry

The Worker accepts an X-License-Key header at /r/pro/approval-inbox.json. Keep the key out of URLs and source control. Private responses use private, no-store. The public registry and MCP catalog contain only the MIT examples.

Set WHOP_API_KEY and WHOP_PRODUCT_ID with `wrangler secret put` for the selling account. The Worker looks up the [Whop membership](https://docs.whop.com/api-reference/memberships/retrieve-membership) on each request. It checks the exact license, product and active or completed status. Missing keys return 401. Unrecognized licenses and unconfigured deployments return 403. Provider failures deny access with 503.

A private build reads the separately supplied component from .local/pro.tsx. A public checkout contains no paid component. The Express example store is an in-memory test fixture and issues no real licenses.

## Install Pro

Open [Approval Inbox](https://agentui.jiree.workers.dev/pro) to download the TypeScript source with your Whop license. Alternatively, merge the following entry into your project's components.json and supply AGENTUI_LICENSE_KEY through your environment.

```json
{
  "registries": {
    "@agentui-pro": {
      "url": "https://agentui.jiree.workers.dev/r/pro/{name}.json",
      "headers": { "X-License-Key": "${AGENTUI_LICENSE_KEY}" }
    }
  }
}
```

Run `npx shadcn@latest add @agentui-pro/approval-inbox`. Avoid committing your environment or sharing install logs.
