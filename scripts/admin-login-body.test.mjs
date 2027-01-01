import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Sentry FRANKHOUBRE-7 : un corps qui n'est pas un formulaire ne doit plus
// faire lever req.formData() jusqu'en 500.
test("admin-login : formData() est protégé et répond 415", () => {
  const src = readFileSync(new URL("../src/app/api/funnel/admin-login/route.ts", import.meta.url), "utf8");
  assert.match(src, /try\s*\{\s*form = await req\.formData\(\);\s*\}\s*catch\s*\{[\s\S]*?status: 415/);
});

test("un corps JSON fait bien lever formData() (cause de l'issue)", async () => {
  const req = new Request("https://example.test/", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}",
  });
  await assert.rejects(() => req.formData(), TypeError);
});
