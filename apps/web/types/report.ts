export type AccessibilityIssue = {
    rule: string;
    description: string;
    severity: string;
    status: string;
    category: string;
};

export type ScanResponse = {
    score: number;
    scannedUrl: string;
    issues: AccessibilityIssue[];
};