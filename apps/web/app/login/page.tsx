"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { Button }
from "@/components/ui/button";

import { Input }
from "@/components/ui/input";

import {
  loginUser,
} from "@/services/auth-service";

import {
  saveToken, saveUser,
} from "@/lib/auth-storage";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [isLoading, setIsLoading] =
    useState(false);

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setError("");

      setIsLoading(true);

      const result =
        await loginUser(
          email,
          password
        );

      saveToken(
        result.token
      );

      saveUser(
        result.user
      );

      router.push(
        "/history"
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="container mx-auto max-w-md p-8">
      <h1 className="mb-6 text-4xl font-bold">
        Login
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        {error && (
          <p className="text-red-500">
            {error}
          </p>
        )}

        <Button
          className="w-full"
          type="submit"
        >
          {isLoading
            ? "Logging in..."
            : "Login"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
      <p className="mt-2 text-center text-sm">
        <Link
          href="/"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Back to Home
        </Link>
      </p>
    </main>
  );
}