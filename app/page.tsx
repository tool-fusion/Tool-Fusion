import Link from "next/link";
import { tools } from "@/data/tools";

export default function HomePage() {
  const featuredTools = tools.slice(0, 8);
  const categories = Array.from(new Set(tools.map((tool) => tool.category)));

  return (
    <main className="bg-white text-gray-900 dark:bg-zinc-950 dark:text-white">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
            ToolFusion
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">
            All your online tools in one clean place.
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Use fast, simple tools for text, developers, files, utilities, and
            more. Built to save time and keep everything in one place.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/tools"
              className="rounded-2xl bg-black px-6 py-3 text-white transition hover:opacity-90 dark:bg-white dark:text-black"
            >
              Browse Tools
            </Link>

            <Link
              href="/pricing"
              className="rounded-2xl border border-gray-300 px-6 py-3 text-gray-900 transition hover:bg-gray-100 dark:border-gray-700 dark:text-white dark:hover:bg-zinc-800"
            >
              View Pricing
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const categorySlug = category.toLowerCase().replace(/\s+/g, "-");

            return (
              <Link
                key={category}
                href={`/tools/category/${categorySlug}`}
                className="rounded-3xl border border-gray-200 p-6 transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-zinc-900"
              >
                <h2 className="text-lg font-semibold">{category}</h2>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  Browse tools in the {category} category.
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
                Popular Tools
              </p>
              <h2 className="mt-3 text-3xl font-bold">Start with these</h2>
            </div>

            <Link
              href="/tools"
              className="text-sm font-medium text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white"
            >
              View all tools
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="rounded-3xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-sm dark:border-gray-800 dark:bg-zinc-900"
              >
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {tool.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{tool.name}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-gray-200 p-8 dark:border-gray-800 dark:bg-zinc-900">
            <h3 className="text-xl font-semibold">Fast</h3>
            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Open a tool and get results instantly without extra steps.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 p-8 dark:border-gray-800 dark:bg-zinc-900">
            <h3 className="text-xl font-semibold">Simple</h3>
            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Clean layouts, clear actions, and no unnecessary clutter.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 p-8 dark:border-gray-800 dark:bg-zinc-900">
            <h3 className="text-xl font-semibold">Growing</h3>
            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
              New tools and premium features can be added over time in one
              platform.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}