import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

test("index.html e allineato a js/i18n.js", () => {
  const out = execFileSync("node", ["tools/sync-i18n.mjs", "--check"], { cwd: new URL("..", import.meta.url), encoding: "utf8" });
  assert.match(out, /allineato/);
});
