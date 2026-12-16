"use client";

import { Button } from "@/components/ui/button";

type Props = {
    onExport: () => void;
};

export function ExportButton({
    onExport,
}: Props) {
    return (
        <Button
            onClick={onExport}
            variant="outline"
        >
            Export PDF
        </Button>
    );
}