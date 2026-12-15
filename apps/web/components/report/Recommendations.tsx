import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
    issues: {
        rule: string;
    }[];
};
export function Recommendations({ issues }: Props) {
    const recommendations = [
        "Add labels to form controls",
        "Improve color contrast for low-visibility text",
        "Provide aria-label for icon-only controls",
        "Add screen reader announcements for dynamic updates",
    ];

    return (
        <div className="space-y-4">
            {issues
                ?.slice(0, 5)
                .map((issue) => (
                    <div
                        key={issue.rule}
                        className="rounded-lg border p-4"
                    >
                        {issue.rule}
                    </div>
                ))}
        </div>
    );
}