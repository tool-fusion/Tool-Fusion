"use client";

import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setShow(true);
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "accepted");
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 w-[320px] rounded-2xl border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-800 dark:bg-zinc-900">
      
      <p className="text-sm text-gray-700 dark:text-gray-300">
        We use cookies to improve your experience.
      </p>

      <div className="mt-3 flex justify-end gap-2">
        <button
          onClick={accept}
          className="rounded-lg bg-black px-3 py-1.5 text-sm text-white hover:opacity-90 dark:bg-white dark:text-black"
        >
          Accept
        </button>
      </div>
    </div>
  );
}