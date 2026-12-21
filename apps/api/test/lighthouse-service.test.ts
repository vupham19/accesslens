import assert from "node:assert/strict";
import { access, constants } from "node:fs/promises";
import { test } from "node:test";
import { getChromeLaunchOptions } from "../src/services/lighthouse-service.js";

test("keeps local Chrome discovery and launch flags", async () => {
  assert.deepEqual(await getChromeLaunchOptions({}), {
    chromeFlags: [
      "--headless",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
  });
});

test("uses a configured Chrome path on Render", async () => {
  const options = await getChromeLaunchOptions({
    RENDER: "true",
    CHROME_PATH: "/opt/render/chrome",
  });

  assert.equal(options.chromePath, "/opt/render/chrome");
  assert.ok(options.chromeFlags.includes("--no-sandbox"));
});

test("resolves the bundled Chromium executable on Render", async () => {
  const options = await getChromeLaunchOptions({ RENDER: "true" });

  assert.ok(options.chromePath);
  await access(options.chromePath, constants.X_OK);
  assert.ok(options.chromeFlags.includes("--no-sandbox"));
});
