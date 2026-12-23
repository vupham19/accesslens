"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
    scanSchema,
    ScanFormData,
} from "@/lib/validations/scan";
import { useState } from "react";
import { runScan } from "@/services/scan-service";
import { useRouter } from "next/navigation";
import { saveReport }
    from "@/lib/report-storage";

export function ScanForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ScanFormData>({
        resolver: zodResolver(scanSchema),
    });

    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const onSubmit = async (
        data: ScanFormData
    ) => {
        try {
            setIsLoading(true);

            const report =
                await runScan(data.url);

            saveReport(report);

            router.push("/results");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form
            id="scan-form"
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto mt-10 max-w-2xl space-y-4"
        >
            <Input
                placeholder="https://example.com"
                {...register("url")}
            />

            {errors.url && (
                <p className="text-sm text-red-500">
                    {errors.url.message}
                </p>
            )}

            <Button
                type="submit"
                className="w-full cursor-pointer"
                disabled={isLoading}
            >
                {isLoading
                    ? "Running Accessibility Scan..."
                    : "Run Accessibility Scan"}
            </Button>
        </form>
    );
}