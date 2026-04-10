export default function ToolStatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="mt-6 whitespace-pre-wrap break-words rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900">
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-2 break-all text-2xl font-semibold text-gray-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}