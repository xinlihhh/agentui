# Private registry

The Worker accepts an X-License-Key header at /r/pro/approval-inbox.json. Keep the key out of URLs and source control. Private responses use private, no-store. The public registry and MCP catalog contain only the MIT examples.

Set WHOP_API_KEY and WHOP_PRODUCT_ID with `wrangler secret put` for the selling account. The Worker looks up the [Whop membership](https://docs.whop.com/api-reference/memberships/retrieve-membership) on each request. It checks the exact license, product and active or completed status. Missing keys return 401. Unrecognized licenses and unconfigured deployments return 403. Provider failures deny access with 503.

A private build reads the separately supplied component from .local/pro.tsx. A public checkout contains no paid component. The Express example store is an in-memory test fixture and issues no real licenses.
