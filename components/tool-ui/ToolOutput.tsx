export default function ToolOutput({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mt-6 whitespace-pre-wrap break-words rounded-2xl border border-gray-200 bg-gray-50 p-4 text-gray-900 transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900 dark:text-white">
      {children}
    </div>
  );
}