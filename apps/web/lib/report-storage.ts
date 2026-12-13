import { ScanResponse }
from "@/types/report";

const KEY = "ACCESS_LENS_REPORT";

export function saveReport(
  report: ScanResponse
) {
  localStorage.setItem(
    KEY,
    JSON.stringify(report)
  );
}

export function getReport() {
  const report =
    localStorage.getItem(KEY);

  if (!report) {
    return null;
  }

  return JSON.parse(report);
}
