import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  copyFileSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const client = new Client({ name: "agentui-check", version: "1.0.0" });
await client.connect(
  new StreamableHTTPClientTransport(
    new URL("/mcp", process.argv[2] ?? "http://127.0.0.1:4381"),
  ),
);
const call = async (name, args = {}) =>
  JSON.parse(
    (await client.callTool({ name, arguments: args })).content[0].text,
  );
assert.equal((await client.listTools()).tools.length, 2);
const items = await call("list_components");
assert.equal(items.length, 5);
const urls = [];
for (const { name } of items) {
  const { url, command } = await call("get_install_command", { name });
  assert.equal(command, "npx shadcn@latest add " + url);
  assert.equal((await (await fetch(url)).json()).name, name);
  if (name !== "agent-ui") urls.push(url);
}
await client.close();
console.log("MCP OK: 2 tools, 5 items");
mkdirSync(".local", { recursive: true });
const dir = mkdtempSync(resolve(".local/install-"));
try {
  mkdirSync(dir + "/src");
  for (const path of ["tsconfig.json", "components.json", "src/style.css"])
    copyFileSync(path, dir + "/" + path);
  writeFileSync(
    dir + "/package.json",
    JSON.stringify({ name: "install-check", private: true }),
  );
  writeFileSync(dir + "/package-lock.json", "{}");
  const run = (bin, args) =>
    execFileSync(
      bin === "npx" ? bin : resolve("node_modules/.bin/" + bin),
      args,
      {
        cwd: dir,
        stdio: "inherit",
        env: {
          ...process.env,
          HOME: dir,
          TMPDIR: dir,
          npm_config_cache: resolve(".local/npm"),
          npm_config_audit: "false",
          npm_config_fund: "false",
        },
      },
    );
  run("npx", ["--yes", "shadcn@latest", "add", "-y", ...urls]);
  for (const { name } of items)
    assert.ok(
      readFileSync(
        dir +
          "/src/components/" +
          (name === "agent-ui" ? "ui/" : "") +
          name +
          ".tsx",
        "utf8",
      ).includes("export"),
    );
  run("tsc", ["--noEmit"]);
  console.log("Installed 5 files and typechecked");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
