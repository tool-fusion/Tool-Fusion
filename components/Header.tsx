"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import HeaderUsage from "./HeaderUsage";
import ThemeToggle from "./ThemeToggle";

type CurrentUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  plan: string;
} | null;

export default function Header() {
  const [user, setUser] = useState<CurrentUser>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch("/api/me", {
          cache: "no-store",
        });

        const data = await res.json();
        setUser(data.user || null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  async function handleLogout() {
    await fetch("/api/logout", {
      method: "POST",
    });

    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-black/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white"
        >
          ToolFusion
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
          >
            Home
          </Link>

          <Link
            href="/tools"
            className="text-sm text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
          >
            Tools
          </Link>

          <Link
            href="/pricing"
            className="text-sm text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
          >
            Pricing
          </Link>

          <ThemeToggle />

          {!loading && !user && (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-gray-300 px-4 py-2 text-black hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-800"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-black px-4 py-2 text-white hover:opacity-90 dark:bg-white dark:text-black"
              >
                Sign Up
              </Link>
            </>
          )}

          {!loading && user && (
            <>
              <Link
                href="/dashboard"
                className="rounded-lg border border-gray-300 px-4 py-2 text-black hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-800"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-black px-4 py-2 text-white hover:opacity-90 dark:bg-white dark:text-black"
              >
                Logout
              </button>

              <HeaderUsage />
            </>
          )}
        </nav>
      </div>
    </header>
  );
}