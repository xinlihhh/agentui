import { randomUUID } from "node:crypto";
import express from "express";
export function exampleStore() {
  const orders = new Map();
  const app = express();
  const issue = (product = "agentui-pro") => {
    const example = "EXAMPLE-" + randomUUID();
    orders.set(example, { product, active: true });
    return example;
  };
  const refund = (key) => {
    const order = orders.get(key);
    if (order) order.active = false;
  };
  app.get("/private/pro-example.json", (req, res) => {
    res.set("Cache-Control", "private, no-store");
    const key = req.get("X-License-Key");
    if (!key) return res.sendStatus(401);
    const order = orders.get(key);
    if (!order?.active || order.product !== "agentui-pro")
      return res.sendStatus(403);
    res.json({
      name: "pro-example",
      type: "registry:component",
      files: [
        {
          path: "components/pro-example.tsx",
          type: "registry:component",
          content:
            "export const ProExample = () => <p>Local license example</p>",
        },
      ],
    });
  });
  return { app, issue, refund };
}
