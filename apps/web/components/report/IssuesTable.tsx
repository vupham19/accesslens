import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";


type Issue = {
    rule: string;
    description: string;
    severity: string;
    status: string;
};

type Props = {
    issues: Issue[];
};

const severityColors = {
    Critical:
        "text-red-600",
    Warning:
        "text-yellow-600",
    Passed:
        "text-green-600",
};

export function IssuesTable({
    issues,
}: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Rule</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>
                        Description
                    </TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {issues?.map((issue) => (
                    <TableRow key={issue.rule}>
                        <TableCell>{issue.rule}</TableCell>
                        <TableCell>
                            <Badge
                                variant={"outline"}
                                className={severityColors[issue.severity as keyof typeof severityColors]}
                            >
                                {issue.severity}</Badge>
                        </TableCell>
                        <TableCell>
                            {issue.status}
                        </TableCell>
                        <TableCell>
                            {issue.description}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}