// Test du filtre de bruit Sentry (src/lib/sentry-noise.ts).
// Lancé par `npm test` (Node 22.18+ lit le TypeScript sans compilation).
import assert from "node:assert/strict";
import { test } from "node:test";
import { isBrowserNoise } from "../src/lib/sentry-noise.ts";

test("FRANKHOUBRE-1 : l'erreur de l'extension MetaMask est du bruit", () => {
  const event = {
    exception: {
      values: [
        {
          value: "MetaMask extension not found",
          stacktrace: { frames: [{ filename: "app:///scripts/inpage.js" }] },
        },
        {
          value: "Failed to connect to MetaMask",
          stacktrace: { frames: [{ filename: "app:///scripts/inpage.js" }] },
        },
      ],
    },
  };
  assert.equal(isBrowserNoise(event), true);
});

test("une pile qui ne passe que par une extension est du bruit", () => {
  const event = {
    exception: {
      values: [{ value: "x is undefined", stacktrace: { frames: [{ filename: "chrome-extension://abc/content.js" }] } }],
    },
  };
  assert.equal(isBrowserNoise(event), true);
});

test("une erreur de nos bundles reste remontée", () => {
  const event = {
    exception: {
      values: [
        {
          value: "Cannot read properties of undefined",
          stacktrace: {
            frames: [{ filename: "chrome-extension://abc/content.js" }, { filename: "app:///_next/static/chunks/page.js" }],
          },
        },
      ],
    },
  };
  assert.equal(isBrowserNoise(event), false);
  assert.equal(isBrowserNoise({}), false);
});
