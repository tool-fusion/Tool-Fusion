export default function ContactSupportPage() {
  const supportEmail =
    process.env.SUPPORT_EMAIL || "support@toolfusion.app";

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 px-6 py-12">
      <div className="mx-auto max-w-3xl space-y-6 text-sm leading-7 text-gray-700 dark:text-gray-300">

        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Contact Support
        </h1>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Need help?
          </h2>
          <p className="mt-2">
            If you have questions about your account, subscription, billing,
            password reset, or technical issues, contact ToolFusion support.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Support email
          </h2>
          <p className="mt-2">
            <a
              href={`mailto:${supportEmail}`}
              className="font-medium text-black dark:text-white underline"
            >
              {supportEmail}
            </a>
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            What to include
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Your account email address</li>
            <li>A short description of the problem</li>
            <li>Screenshots if relevant</li>
            <li>The tool or page where the issue happened</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Response time
          </h2>
          <p className="mt-2">
            We aim to respond within 24–72 hours.
          </p>
        </section>

      </div>
    </div>
  );
}