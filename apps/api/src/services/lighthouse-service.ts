import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";

type ChromeRuntimeEnvironment = Partial<
  Pick<NodeJS.ProcessEnv, "CHROME_PATH" | "RENDER">
>;

export async function getChromeLaunchOptions(
  environment: ChromeRuntimeEnvironment = process.env
) {
  const chromePath = environment.CHROME_PATH || undefined;

  if (environment.RENDER !== "true") {
    return {
      ...(chromePath ? { chromePath } : {}),
      chromeFlags: [
        "--headless",
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
      ],
    };
  }

  const chromium = (await import("@sparticuz/chromium")).default;

  return {
    chromePath: chromePath ?? await chromium.executablePath(),
    chromeFlags: chromium.args,
  };
}

export async function runLighthouse(
  url: string
) {
  const chrome = await launch(await getChromeLaunchOptions());

  try {
    const result = await lighthouse(url, {
      port: chrome.port,
      onlyCategories: ["accessibility"],
    });

    if (!result) {
      throw new Error("Lighthouse returned no results");
    }

    return result;
  } finally {
    chrome.kill();
  }
}