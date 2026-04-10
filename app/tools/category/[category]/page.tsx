import Link from "next/link";
import { notFound } from "next/navigation";
import { tools } from "@/data/tools";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

function slugifyCategory(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;

  const matchedTools = tools.filter(
    (tool) => slugifyCategory(tool.category) === category
  );

  if (matchedTools.length === 0) {
    notFound();
  }

  const categoryTitle = matchedTools[0].category;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
            ToolFusion
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            {categoryTitle}
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Browse all tools in the {categoryTitle} category.
          </p>
        </div>

        <div className="mt-10">
          <Link
            href="/tools"
            className="inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
          >
            ← Back to all tools
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {matchedTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    {tool.category}
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-gray-900">
                    {tool.name}
                  </h2>
                </div>

                <span className="text-sm text-gray-400 transition group-hover:text-gray-700">
                  →
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-gray-600">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}