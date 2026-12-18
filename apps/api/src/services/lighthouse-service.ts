import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";

export async function runLighthouse(
  url: string
) {
  const chrome = await launch({
    chromeFlags: ["--headless",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",],
  });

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