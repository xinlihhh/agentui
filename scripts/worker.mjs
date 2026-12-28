import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import template from "../registry.json";
import bundle from "../.local/items.json";
import { authorize } from "./whop.mjs";
const schema = "https://ui.shadcn.com/schema/registry-item.json";
const reply = (data) => ({
  content: [{ type: "text", text: JSON.stringify(data) }],
});
export default {
  async fetch(req, env) {
    const { origin, pathname: path } = new URL(req.url);
    if (path === "/mcp/.well-known/glama.json" && req.method === "GET") {
      return env.GLAMA_CLAIM
        ? Response.json(
            {
              $schema: "https://glama.ai/mcp/schemas/connector.json",
              claim: env.GLAMA_CLAIM,
            },
            { headers: { "Cache-Control": "no-store" } },
          )
        : new Response(null, { status: 404 });
    }
    const registry = {
      ...template,
      homepage: origin,
      items: template.items.map((item) => ({
        ...item,
        registryDependencies: item.registryDependencies?.map(
          (dep) => origin + new URL(dep).pathname,
        ),
      })),
    };
    if (path === "/mcp") {
      if (req.method !== "POST")
        return new Response(null, { status: 405, headers: { Allow: "POST" } });
      const catalog = registry.items.map(({ name, title }) => ({
        name,
        title,
        url: origin + "/r/" + name + ".json",
      }));
      const server = new McpServer({ name: "agentui", version: "1.0.0" });
      server.registerTool(
        "list_components",
        { description: "Browse free AgentUI components and examples." },
        () => reply(catalog),
      );
      server.registerTool(
        "get_install_command",
        {
          description:
            "Get a shadcn install command for a React project using Tailwind CSS v4.",
          inputSchema: { name: z.enum(catalog.map((i) => i.name)) },
        },
        ({ name }) => {
          const item = catalog.find((i) => i.name === name);
          return reply({
            ...item,
            command: "npx shadcn@latest add " + item.url,
          });
        },
      );
      const transport = new WebStandardStreamableHTTPServerTransport({
        sessionIdGenerator: undefined,
        enableJsonResponse: true,
      });
      await server.connect(transport);
      try {
        return await transport.handleRequest(req);
      } finally {
        await server.close();
      }
    }
    if (req.method !== "GET") return new Response(null, { status: 405 });
    if (path === "/pro") return env.ASSETS.fetch(req);
    if (path === "/health") return Response.json({ ok: true });
    if (path === "/registry.json" || path === "/r/registry.json")
      return Response.json(registry);
    if (path.startsWith("/r/pro/")) {
      const headers = { "Cache-Control": "private, no-store" };
      const status = await authorize(req.headers.get("X-License-Key"), env);
      if (status !== 200) return new Response(null, { status, headers });
      if (path !== "/r/pro/approval-inbox.json" || !bundle.pro)
        return new Response(null, { status: 404, headers });
      return Response.json(
        {
          $schema: schema,
          name: "approval-inbox",
          type: "registry:component",
          files: [
            {
              path: "src/components/approval-inbox.tsx",
              type: "registry:component",
              content: bundle.pro,
            },
          ],
        },
        { headers },
      );
    }
    const item = registry.items.find((i) => path === "/r/" + i.name + ".json");
    if (item)
      return Response.json({
        $schema: schema,
        ...item,
        files: item.files.map((f) => ({ ...f, content: bundle.files[f.path] })),
      });
    return new Response(null, { status: 404 });
  },
};
