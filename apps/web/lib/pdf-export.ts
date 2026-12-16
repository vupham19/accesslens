import jsPDF from "jspdf";

export function exportReport(
    report: {
        scannedUrl: string;
        score: number;
        issues: {
            rule: string;
            severity: string;
        }[];
    }
) {
    const pdf = new jsPDF();

    pdf.setFontSize(18);

    pdf.text(
        "Accessibility Report",
        20,
        20
    );

    pdf.setFontSize(12);

    pdf.text(
        `Website: ${report.scannedUrl}`,
        20,
        40
    );

    pdf.text(
        `Score: ${report.score}`,
        20,
        50
    );


    pdf.text(
        `Generated: ${new Date().toLocaleString()}`,
        20,
        60
    );

    pdf.text(
        `Findings: ${report.issues.length}`,
        20,
        70
    );

    let y = 90;

    pdf.text(
        "Issues",
        20,
        y
    );

    y += 10;



    report.issues.forEach(
        (issue) => {
            pdf.text(
                `${issue.rule} - ${issue.severity}`,
                20,
                y
            );

            y += 10;
        }
    );

    pdf.save(
        "accessibility-report.pdf"
    );
}