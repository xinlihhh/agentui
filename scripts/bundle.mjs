import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import registry from "../registry.json" with { type: "json" };
mkdirSync(".local", { recursive: true });
const files = Object.fromEntries(
  registry.items.flatMap((i) =>
    i.files.map((f) => [f.path, readFileSync(f.path, "utf8")]),
  ),
);
const pro = existsSync(".local/pro.tsx")
  ? readFileSync(".local/pro.tsx", "utf8")
  : null;
writeFileSync(".local/items.json", JSON.stringify({ files, pro }));
