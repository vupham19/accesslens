"use client";

import { Button } from "@/components/ui/button";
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
        <header className="border-b">
            <div className="container mx-auto flex h-16 items-center justify-between px-6">
                <div className="font-bold text-xl">
                    AccessLens
                </div>

                <nav className="hidden gap-6 md:flex">
                    <nav className="hidden gap-6 md:flex">
                        <Link href="/">
                            Home
                        </Link>

                        {loggedIn ? (
                            <>
                                <Link href="/history">
                                    History
                                </Link>

                                <button
                                    onClick={() => {
                                        logout();
                                        window.location.href = "/";
                                    }}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login">
                                    Login
                                </Link>

                                <Link href="/register">
                                    Register
                                </Link>
                            </>
                        )}

                        <a href="#features">
                            Features
                        </a>

                        <a href="#how-it-works">
                            How It Works
                        </a>
                    </nav>
                </nav>

                <Button>
                    Start Free Scan
                </Button>
            </div>
        </header>
    );
}