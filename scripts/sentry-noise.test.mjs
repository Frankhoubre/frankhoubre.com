// Test du filtre de bruit Sentry (src/lib/sentry-noise.ts).
// Lancé par `npm test` (Node 22.18+ lit le TypeScript sans compilation).
import assert from "node:assert/strict";
import { test } from "node:test";
import { isBrowserNoise, isLocalRequest } from "../src/lib/sentry-noise.ts";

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

test("FRANKHOUBRE-3 : le canal de message fermé par une extension est du bruit", () => {
  const event = {
    exception: {
      values: [
        {
          value:
            "A listener indicated an asynchronous response by returning true, but the message channel closed before a response was received",
          stacktrace: { frames: [{ filename: "app:///injectedScript.bundle.js" }] },
        },
      ],
    },
  };
  assert.equal(isBrowserNoise(event), true);
  const autre = { exception: { values: [{ value: "boom", stacktrace: { frames: [{ filename: "app:///injectedScript.bundle.js" }] } }] } };
  assert.equal(isBrowserNoise(autre), true);
});

test("FRANKHOUBRE-2 : le rejet d'un wallet dont la pile n'est qu'extension est du bruit", () => {
  const ext = "chrome-extension://hklhheigdmpoolooomdihmhlpjjdbklf/extensionServiceWorker.js";
  const event = {
    exception: { values: [{ value: "Object captured as promise rejection with keys: code, message, stack" }] },
    extra: {
      __serialized__: {
        code: 4900,
        message: "The provider is disconnected from all chains.",
        stack: `Error: The provider is disconnected from all chains.\n    at getEthProviderError (${ext}:2:1)\n    at ${ext}:2:3`,
      },
    },
  };
  assert.equal(isBrowserNoise(event), true);
  const notre = structuredClone(event);
  notre.extra.__serialized__.stack = `Error: x\n    at f (${ext}:2:1)\n    at g (https://frankhoubre.com/_next/static/chunks/page.js:1:1)`;
  assert.equal(isBrowserNoise(notre), false);
});

test("FRANKHOUBRE-4 : le port d'extension déconnecté, rejeté sans pile, est du bruit", () => {
  const event = {
    exception: { values: [{ value: "Object captured as promise rejection with keys: code, data, message" }] },
    extra: {
      __serialized__: {
        code: -32603,
        data: { originalError: "[Object]" },
        message: "Attempting to use a disconnected port object",
      },
    },
  };
  assert.equal(isBrowserNoise(event), true);
  const notre = structuredClone(event);
  notre.extra.__serialized__.message = "Échec du chargement du cours";
  assert.equal(isBrowserNoise(notre), false);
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

test("FRANKHOUBRE-6 : une requête vers localhost vient d'un poste local, pas de la production", () => {
  assert.equal(isLocalRequest({ request: { method: "POST", url: "http://localhost:3101/api/buzz/event" } }), true);
  assert.equal(isLocalRequest({ request: { url: "http://127.0.0.1:3000/" } }), true);
  assert.equal(isLocalRequest({ request: { url: "http://[::1]:3000/" } }), true);
  assert.equal(isLocalRequest({ request: { url: "http://macbook-pro.local:3000/" } }), true);
});

test("une requête du site public reste remontée", () => {
  assert.equal(isLocalRequest({ request: { url: "https://frankhoubre.com/api/buzz/event" } }), false);
  assert.equal(isLocalRequest({ request: { url: "https://www.frankhoubre.com/" } }), false);
  assert.equal(isLocalRequest({ request: { url: "pas une url" } }), false);
  assert.equal(isLocalRequest({}), false);
});
