export type AccessibilityIssue = {
    rule: string;
    severity: string;
  };

  export type ScanResponse = {
    score: number;
    scannedUrl: string;
    issues: AccessibilityIssue[];
  };