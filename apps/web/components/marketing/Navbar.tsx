"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
    isLoggedIn,
    logout,
    subscribeAuthState,
} from "@/lib/auth-storage";
import { logoutUser } from "@/services/auth-service";

export function Navbar() {
    const router = useRouter();
    const loggedIn = useSyncExternalStore(
        subscribeAuthState,
        isLoggedIn,
        () => false
    );
    const [menuOpen, setMenuOpen] =
        useState(false);
    const [logoutError, setLogoutError] =
        useState("");
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!menuOpen) {
            return;
        }

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
            }
        };

        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);
    const navItemClassName =
        "cursor-pointer rounded-md px-2 py-2 text-base font-semibold leading-6 text-foreground/80 transition-colors hover:bg-nav-hover hover:text-white focus-visible:bg-nav-hover focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 md:py-0";

    const handleLogout = async () => {
        closeMenu();
        setLogoutError("");

        try {
            await logoutUser();
            logout();
            router.push("/");
        } catch {
            setLogoutError("Unable to log out. Please try again.");
        }
    };

    return (
        <header className="relative border-b">
            <div className="container mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
                <div className="shrink-0 text-xl font-bold">
                    AccessLens
                </div>

                <nav
                    id="primary-navigation"
                    aria-label="Primary navigation"
                    className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full z-50 flex-col gap-1 border-b bg-background px-6 py-3 shadow-md md:static md:z-auto md:mx-auto md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
                >
                    <Link
                        href="/"
                        onClick={closeMenu}
                        className={navItemClassName}
                    >
                        Home
                    </Link>

                    {loggedIn ? (
                        <>
                            <Link
                                href="/history"
                                onClick={closeMenu}
                                className={navItemClassName}
                            >
                                History
                            </Link>

                            <button
                                onClick={() => void handleLogout()}
                                className={`${navItemClassName} text-left`}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                onClick={closeMenu}
                                className={navItemClassName}
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                onClick={closeMenu}
                                className={navItemClassName}
                            >
                                Register
                            </Link>
                        </>
                    )}

                    <a
                        href="#features"
                        onClick={closeMenu}
                        className={navItemClassName}
                    >
                        Features
                    </a>

                    <a
                        href="#how-it-works"
                        onClick={closeMenu}
                        className={navItemClassName}
                    >
                        How It Works
                    </a>
                    <Link
                        href="/about"
                        onClick={closeMenu}
                        className={navItemClassName}
                    >
                        About
                    </Link>
                </nav>

                <div className="flex shrink-0 items-center gap-2">
                    <button
                        ref={menuButtonRef}
                        type="button"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-controls="primary-navigation"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((open) => !open)}
                        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-nav-hover hover:text-white focus-visible:bg-nav-hover focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 md:hidden"
                    >
                        {menuOpen ? (
                            <X aria-hidden="true" className="size-4" />
                        ) : (
                            <Menu aria-hidden="true" className="size-4" />
                        )}
                    </button>

                    <Button
                        asChild
                        className="h-9 cursor-pointer px-2.5 text-xs font-semibold sm:h-10 sm:px-4 sm:text-sm"
                    >
                        <Link href="/#scan-form">
                            Start Free Scan
                        </Link>
                    </Button>
                </div>
            </div>
            {logoutError && (
                <p role="alert" className="container mx-auto px-4 py-2 text-sm text-red-500">
                    {logoutError}
                </p>
            )}
        </header>
    );
}