import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-black">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-gray-600 dark:text-gray-400 sm:flex-row sm:items-center sm:justify-between">
        <div>© 2026 ToolFusion. All rights reserved.</div>

        <div className="flex flex-wrap items-center gap-4">
          <Link href="/terms" className="hover:text-black dark:hover:text-white">
            Terms of Use
          </Link>

          <Link href="/contact-support" className="hover:text-black dark:hover:text-white">
            Contact Support
          </Link>

          <Link href="/privacy" className="hover:text-black dark:hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}