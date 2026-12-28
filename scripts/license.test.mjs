// @vitest-environment node
import { test, expect, beforeAll, afterAll } from "vitest";
import { once } from "node:events";
import { exampleStore } from "./license.mjs";
const { app, issue, refund } = exampleStore();
let server;
beforeAll(async () => {
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
});
afterAll(() => server.close());
const get = (key) =>
  fetch(
    "http://127.0.0.1:" + server.address().port + "/private/pro-example.json",
    { headers: key ? { "X-License-Key": key } : {} },
  );
test("missing license", async () => expect((await get()).status).toBe(401));
test("unknown example", async () =>
  expect((await get(exampleStore().issue())).status).toBe(403));
test("wrong product", async () =>
  expect((await get(issue("other"))).status).toBe(403));
test("one payment allows repeat downloads", async () => {
  const k = issue();
  expect((await get(k)).status).toBe(200);
  expect((await (await get(k)).json()).name).toBe("pro-example");
});
test("refund revokes access", async () => {
  const k = issue();
  refund(k);
  expect((await get(k)).status).toBe(403);
});
