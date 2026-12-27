// Test du nettoyage des chemins non ASCII (src/lib/non-ascii-path.ts).
// Lancé par `npm test` (Node 22.18+ lit le TypeScript sans compilation).
import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanNonAsciiPath } from "../src/lib/non-ascii-path.ts";

test("FRANKHOUBRE-5 : « ）→ » collé au slug est retiré", () => {
  assert.equal(
    cleanNonAsciiPath("/en/blog/parametrer-rythme-montage-ads-ia-15s-30s%EF%BC%89%E2%86%92"),
    "/en/blog/parametrer-rythme-montage-ads-ia-15s-30s",
  );
});

test("un chemin ASCII ne change pas", () => {
  assert.equal(cleanNonAsciiPath("/blog/mon-article"), null);
  assert.equal(cleanNonAsciiPath("/en/blog/a%20b"), null);
});

test("un encodage % invalide est laissé à Next.js", () => {
  assert.equal(cleanNonAsciiPath("/blog/%E0%A4%A"), null);
});

test("un chemin fait seulement de non ASCII revient à la racine du dossier", () => {
  assert.equal(cleanNonAsciiPath("/blog/%E2%86%92"), "/blog");
  assert.equal(cleanNonAsciiPath("/%E2%86%92"), "/");
});
