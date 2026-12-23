import assert from "node:assert/strict";
import { mock, test } from "node:test";

type ChromeOptions = {
  chromePath?: string;
  chromeFlags?: string[];
};

type ChromeInstance = {
  port: number;
  kill: () => Promise<void>;
};

let launchImplementation: (options: ChromeOptions) => Promise<ChromeInstance>;
let lighthouseImplementation: (
  url: string,
  options: { port: number; onlyCategories: string[] }
) => Promise<unknown>;

const launch = mock.fn((options: ChromeOptions) =>
  launchImplementation(options)
);
const lighthouse = mock.fn((url: string, options: {
  port: number;
  onlyCategories: string[];
}) => lighthouseImplementation(url, options));

mock.module("chrome-launcher", {
  namedExports: { launch },
});
mock.module("lighthouse", {
  defaultExport: lighthouse,
});

const { runLighthouse } = await import("../src/services/lighthouse-service.js");

function resetMocks() {
  launch.mock.resetCalls();
  lighthouse.mock.resetCalls();
}

test("launches Chrome, runs the accessibility audit, and closes Chrome", async () => {
  resetMocks();
  const kill = mock.fn(async () => {});
  const result = { lhr: { categories: { accessibility: { score: 1 } } } };
  launchImplementation = async () => ({ port: 9222, kill });
  lighthouseImplementation = async () => result;

  assert.equal(await runLighthouse("https://example.com"), result);
  assert.deepEqual(launch.mock.calls[0]?.arguments[0], {
    chromeFlags: [
      "--headless",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
  });
  assert.deepEqual(lighthouse.mock.calls[0]?.arguments, [
    "https://example.com",
    { port: 9222, onlyCategories: ["accessibility"] },
  ]);
  assert.equal(kill.mock.callCount(), 1);
});

test("closes Chrome and propagates Lighthouse failures", async () => {
  resetMocks();
  const kill = mock.fn(async () => {});
  const error = new Error("audit failed");
  launchImplementation = async () => ({ port: 9222, kill });
  lighthouseImplementation = async () => {
    throw error;
  };

  await assert.rejects(runLighthouse("https://example.com"), error);
  assert.equal(kill.mock.callCount(), 1);
});

test("closes Chrome and rejects empty Lighthouse results", async () => {
  resetMocks();
  const kill = mock.fn(async () => {});
  launchImplementation = async () => ({ port: 9222, kill });
  lighthouseImplementation = async () => undefined;

  await assert.rejects(
    runLighthouse("https://example.com"),
    /Lighthouse returned no results/
  );
  assert.equal(kill.mock.callCount(), 1);
});

test("propagates Chrome launch failures without invoking Lighthouse", async () => {
  resetMocks();
  const error = new Error("Chrome unavailable");
  launchImplementation = async () => {
    throw error;
  };
  lighthouseImplementation = async () => {
    throw new Error("should not be called");
  };

  await assert.rejects(runLighthouse("https://example.com"), error);
  assert.equal(lighthouse.mock.callCount(), 0);
});
