"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
    scanSchema,
    ScanFormData,
} from "@/lib/validations/scan";

export function ScanForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ScanFormData>({
        resolver: zodResolver(scanSchema),
    });

    const onSubmit = (
        data: ScanFormData
    ) => {
        window.location.href =
            "/results?url=" +
            encodeURIComponent(data.url);
    };

    return (
        <form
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
                className="w-full"
            >
                Run Accessibility Scan
            </Button>
        </form>
    );
}