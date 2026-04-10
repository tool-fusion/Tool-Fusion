"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { tools } from "@/data/tools";

export default function ToolsPage() {
  const [search, setSearch] = useState("");

  const filteredTools = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return tools;

    return tools.filter((tool) => {
      return (
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query)
      );
    });
  }, [search]);

  const categories = [
    "Developer Tools",
    "Utilities",
    "Generators",
    "Text Tools",
    "Text Cleaning",
    "Counters",
  ];

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
            ToolFusion
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Browse all tools
          </h1>

          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Fast, simple tools for developers, text editing, utilities, and more.
          </p>
        </div>

        <div className="mt-10">
          <input
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-base text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-black dark:border-gray-800 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500 dark:focus:border-gray-600"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((category) => {
            const categorySlug = category.toLowerCase().replace(/\s+/g, "-");

            return (
              <Link
                key={category}
                href={`/tools/category/${categorySlug}`}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 transition hover:border-gray-300 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-gray-700 dark:hover:bg-gray-800"
              >
                {category}
              </Link>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    {tool.category}
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-gray-900 dark:text-white">
                    {tool.name}
                  </h2>
                </div>

                <span className="text-sm text-gray-400 transition group-hover:text-gray-700 dark:text-gray-500 dark:group-hover:text-gray-300">
                  →
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-400">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
            No tools found.
          </div>
        )}
      </div>
    </main>
  );
}