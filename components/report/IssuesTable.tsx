import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";

  type Issue = {
    rule: string;
    severity: string;
    status: string;
  };

  type Props = {
    issues: Issue[];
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
          </TableRow>
        </TableHeader>

        <TableBody>
          {issues.map((issue) => (
            <TableRow key={issue.rule}>
              <TableCell>{issue.rule}</TableCell>
              <TableCell>
                {issue.severity}
              </TableCell>
              <TableCell>
                {issue.status}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }