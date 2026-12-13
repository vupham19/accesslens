import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";

export async function runLighthouse(
  url: string
) {
  const chrome = await launch({
    chromeFlags: ["--headless"],
  });

  const result = await lighthouse(
    url,
    {
      port: chrome.port,
      onlyCategories: [
        "accessibility",
      ],
    }
  );

  await chrome.kill();

  return result;
}