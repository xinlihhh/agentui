import { readFileSync } from "node:fs";
import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import template from "../registry.json" with { type: "json" };
const stdio = process.argv.includes("--stdio");
const registry = stdio
  ? template
  : JSON.parse(
      JSON.stringify(template).replaceAll(
        template.homepage,
        "http://127.0.0.1:4381",
      ),
    );
const app = createMcpExpressApp();
const catalog = registry.items.map(({ name, title }) => ({
  name,
  title,
  url: registry.homepage + "/r/" + name + ".json",
}));
app.get(["/", "/registry.json", "/r/registry.json"], (_, res) =>
  res.json(registry),
);
app.get("/r/:name.json", (req, res) => {
  const item = registry.items.find((i) => i.name === req.params.name);
  if (!item) return res.sendStatus(404);
  res.json({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
    files: item.files.map((f) => ({
      ...f,
      content: readFileSync(f.path, "utf8"),
    })),
  });
});
const reply = (data) => ({
  content: [{ type: "text", text: JSON.stringify(data) }],
});
function createServer() {
  const mcp = new McpServer({ name: "agentui", version: "1.0.0" });
  mcp.registerTool(
    "list_components",
    { description: "List free AgentUI components and pages." },
    () => reply(catalog),
  );
  mcp.registerTool(
    "get_install_command",
    {
      description: "Get a shadcn command for a React + Tailwind v4 project.",
      inputSchema: { name: z.enum(catalog.map((i) => i.name)) },
    },
    ({ name }) => {
      const item = catalog.find((i) => i.name === name);
      return reply({ ...item, command: "npx shadcn@latest add " + item.url });
    },
  );
  return mcp;
}
app.post("/mcp", async (req, res) => {
  const mcp = createServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  res.on("close", () => void mcp.close());
  await mcp.connect(transport);
  await transport.handleRequest(req, res, req.body);
});
app.all("/mcp", (_, res) => res.sendStatus(405));
if (stdio) await createServer().connect(new StdioServerTransport());
else
  app.listen(4381, "127.0.0.1", () => console.log(registry.homepage + "/mcp"));
