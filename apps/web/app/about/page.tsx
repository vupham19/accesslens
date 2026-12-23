import type { Metadata } from "next";
import Link from "next/link";

import {
    ArrowRight,
    Code2,
    Database,
    GitBranch,
    Globe,
    Layers,
    ShieldCheck,
    Workflow,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
    title: "About | AccessLens",
    description:
        "Learn about AccessLens, an accessibility auditing platform built by Vu Pham.",
};

const technologies = [
    {
        name: "Next.js & React",
        description: "Modern frontend architecture",
        icon: Globe,
    },
    {
        name: "TypeScript",
        description: "Type-safe application development",
        icon: Code2,
    },
    {
        name: "Node.js & Express",
        description: "REST API development",
        icon: Layers,
    },
    {
        name: "PostgreSQL & Prisma",
        description: "Data persistence and modeling",
        icon: Database,
    },
    {
        name: "Lighthouse",
        description: "Automated accessibility auditing",
        icon: ShieldCheck,
    },
    {
        name: "GitHub Actions",
        description: "Continuous integration",
        icon: Workflow,
    },
];

const challenges = [
    {
        title: "Building a Full-Stack Architecture",
        description:
            "Designed a monorepo architecture separating the Next.js frontend from the Express backend, enabling independent development and deployment.",
    },
    {
        title: "Implementing Accessibility Auditing",
        description:
            "Integrated Google Lighthouse to analyze websites, extract accessibility findings, and generate actionable reports.",
    },
    {
        title: "Handling Resource Constraints",
        description:
            "Investigated memory limitations when running Chromium and Lighthouse in a cloud environment, highlighting the importance of resource management and scalable architecture.",
    },
    {
        title: "Database Migration",
        description:
            "Migrated the application from SQLite to PostgreSQL using Prisma to support persistent cloud storage.",
    },
    {
        title: "Authentication and Data Security",
        description:
            "Implemented JWT authentication and user-specific scan history to separate user data.",
    },
    {
        title: "Continuous Integration",
        description:
            "Configured automated testing and build validation using GitHub Actions.",
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen">
            <section className="border-b bg-muted/30 px-6 py-24">
                <div className="mx-auto max-w-5xl text-center">
                    <span className="inline-flex rounded-full border bg-background px-4 py-2 text-sm font-medium">
                        About AccessLens
                    </span>

                    <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-6xl">
                        Making the web more accessible,
                        one audit at a time.
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                        AccessLens is a full-stack accessibility auditing
                        platform designed to help developers identify,
                        understand, and address accessibility issues
                        across modern websites.
                    </p>

                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <Button asChild size="lg">
                            <Link href="/">
                                Explore AccessLens
                                <ArrowRight className="ml-2 size-4" />
                            </Link>
                        </Button>

                        <Button asChild variant="outline" size="lg">
                            <a
                                href="https://github.com/vupham19/accesslens"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <GitBranch className="mr-2 size-4" />
                                View Source Code
                            </a>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20">
                <div className="mx-auto max-w-5xl">
                    <div className="grid gap-12 md:grid-cols-2 md:items-center">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                                The Developer
                            </p>

                            <h2 className="mt-4 text-3xl font-bold">
                                Hi, I&apos;m Vu Pham.
                            </h2>

                            <p className="mt-6 leading-8 text-muted-foreground">
                                I&apos;m a software engineer specializing in
                                React, TypeScript, frontend architecture,
                                and accessible web and mobile applications.
                            </p>

                            <p className="mt-4 leading-8 text-muted-foreground">
                                My experience includes building user-facing
                                applications, integrating APIs, improving
                                accessibility, and collaborating across
                                engineering and product teams.
                            </p>

                            <p className="mt-4 leading-8 text-muted-foreground">
                                I created AccessLens to combine my software
                                engineering experience with my interest in
                                building inclusive digital experiences.
                            </p>
                        </div>

                        <Card className="bg-muted/30">
                            <CardHeader>
                                <CardTitle>
                                    Engineering Focus
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <ul className="space-y-4 text-sm">
                                    {[
                                        "Frontend architecture and scalability",
                                        "React and TypeScript development",
                                        "Web and mobile accessibility",
                                        "REST API integration",
                                        "Full-stack application development",
                                        "Testing and maintainability",
                                    ].map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
                                            />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            <section className="bg-muted/30 px-6 py-20">
                <div className="mx-auto max-w-5xl">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-bold">
                            Technology Stack
                        </h2>

                        <p className="mt-4 text-muted-foreground">
                            AccessLens combines modern frontend technologies,
                            backend services, and cloud infrastructure.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {technologies.map((technology) => {
                            const Icon = technology.icon;

                            return (
                                <Card key={technology.name}>
                                    <CardHeader>
                                        <Icon
                                            aria-hidden="true"
                                            className="mb-3 size-8 text-primary"
                                        />

                                        <CardTitle className="text-lg">
                                            {technology.name}
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">
                                            {technology.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20">
                <div className="mx-auto max-w-5xl">
                    <h2 className="text-3xl font-bold">
                        Engineering Challenges & Solutions
                    </h2>

                    <p className="mt-4 max-w-3xl text-muted-foreground">
                        Building AccessLens involved solving practical
                        engineering problems across frontend development,
                        backend architecture, infrastructure, and data
                        persistence.
                    </p>

                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        {challenges.map((challenge) => (
                            <Card key={challenge.title}>
                                <CardHeader>
                                    <CardTitle className="text-lg">
                                        {challenge.title}
                                    </CardTitle>
                                </CardHeader>

                                <CardContent>
                                    <p className="leading-7 text-muted-foreground">
                                        {challenge.description}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-t bg-muted/30 px-6 py-20">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-bold">
                        Explore the Project
                    </h2>

                    <p className="mt-4 text-muted-foreground">
                        AccessLens is a personal engineering project
                        demonstrating full-stack development, accessibility
                        engineering, and modern application architecture.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Button asChild>
                            <Link href="/">
                                Try AccessLens
                            </Link>
                        </Button>

                        <Button asChild variant="outline">
                            <a
                                href="https://github.com/vupham19/accesslens"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <GitBranch className="mr-2 size-4" />
                                GitHub Repository
                            </a>
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    );
}