"use client";

import { Button } from "@/components/ui/button";
import { ScanEye } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
    isLoggedIn,
    logout,
} from "@/lib/auth-storage";

export function Navbar() {
    const [loggedIn, setLoggedIn] =
        useState(false);

    useEffect(() => {
        setLoggedIn(
            isLoggedIn()
        );
    }, []);

    return (
        <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 shadow-sm backdrop-blur-xl">
            <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
                <Link
                    href="/"
                    aria-label="AccessLens home"
                    className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2"
                >
                    <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm ring-1 ring-border/40 transition-transform group-hover:scale-105">
                        <ScanEye aria-hidden="true" className="size-[18px]" strokeWidth={2.25} />
                    </span>
                    <span className="text-[17px] font-bold tracking-tight text-foreground">
                        AccessLens
                    </span>
                </Link>

                <nav
                    aria-label="Primary navigation"
                    className="hidden items-center gap-0.5 rounded-full border border-border/70 bg-muted/50 p-1 shadow-sm md:flex"
                >
                    <Link
                        href="/"
                        className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                        Home
                    </Link>

                    {loggedIn ? (
                        <>
                            <Link
                                href="/history"
                                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                            >
                                History
                            </Link>

                            <button
                                onClick={() => {
                                    logout();
                                    window.location.href = "/";
                                }}
                                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                            >
                                Register
                            </Link>
                        </>
                    )}

                    <a
                        href="#features"
                        className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                        Features
                    </a>

                    <a
                        href="#how-it-works"
                        className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                        How It Works
                    </a>
                </nav>

                <div className="shrink-0">
                    <Button className="h-9 rounded-full px-3.5 text-xs shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:h-10 sm:px-5 sm:text-sm">
                        Start Free Scan
                    </Button>
                </div>
            </div>
        </header>
    );
}