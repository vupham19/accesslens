export function getSeverity(
    auditScore: number
) {
    if (auditScore === 0) {
        return "Critical";
    }

    if (auditScore < 1) {
        return "Warning";
    }

    return "Passed";
}