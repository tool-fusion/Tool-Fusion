export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 text-sm leading-7 bg-white text-gray-700 dark:bg-gray-900 dark:text-gray-300 min-h-screen">
      <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
        Privacy Policy
      </h1>

      <p>Last updated: [DATE]</p>

      <h2 className="mt-8 font-semibold text-lg">1. Information We Collect</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>Name and email</li>
        <li>Account activity and usage</li>
        <li>Device, IP, browser info</li>
      </ul>

      <h2 className="mt-8 font-semibold text-lg">2. How We Use Data</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>Provide and improve services</li>
        <li>Manage subscriptions</li>
        <li>Prevent abuse and fraud</li>
        <li>Analytics and performance tracking</li>
      </ul>

      <h2 className="mt-8 font-semibold text-lg">3. Legal Basis</h2>
      <p>
        We process data based on consent, contract, and legitimate interest.
      </p>

      <h2 className="mt-8 font-semibold text-lg">4. Payments</h2>
      <p>
        Payments are securely handled via Stripe. We do not store payment details.
      </p>

      <h2 className="mt-8 font-semibold text-lg">5. Cookies & Tracking</h2>
      <p>
        We use cookies for authentication and analytics.
      </p>

      <h2 className="mt-8 font-semibold text-lg">6. Data Sharing</h2>
      <p>
        We do not sell your data. Data may be shared with:
      </p>
      <ul className="list-disc ml-6 mt-2">
        <li>Hosting providers</li>
        <li>Payment providers</li>
        <li>Analytics services</li>
      </ul>

      <h2 className="mt-8 font-semibold text-lg">7. Data Retention</h2>
      <p>
        Data is retained only as long as necessary.
      </p>

      <h2 className="mt-8 font-semibold text-lg">8. Security</h2>
      <p>
        We implement security measures but cannot guarantee absolute security.
      </p>

      <h2 className="mt-8 font-semibold text-lg">9. User Rights</h2>
      <p>You may request:</p>
      <ul className="list-disc ml-6 mt-2">
        <li>Access</li>
        <li>Correction</li>
        <li>Deletion</li>
      </ul>

      <h2 className="mt-8 font-semibold text-lg">10. International Transfers</h2>
      <p>
        Data may be processed outside your country.
      </p>

      <h2 className="mt-8 font-semibold text-lg">11. Children</h2>
      <p>
        The service is not intended for users under 13.
      </p>

      <h2 className="mt-8 font-semibold text-lg">12. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy at any time.
      </p>
      <p className="mt-2">
        We will notify users of significant changes where appropriate.
      </p>
      <p className="mt-2">
        Continued use of the Service after updates indicates acceptance of the revised policy.
      </p>

      <h2 className="mt-8 font-semibold text-lg">13. Contact</h2>
      <p>
        Contact support via the website.
      </p>

      <h2 className="mt-8 font-semibold text-lg">Affiliate Links</h2>

<p>
  Our website may include affiliate links to third-party services. If you click on these links,
  third-party providers may collect data in accordance with their own privacy policies.
</p>

<p className="mt-2">
  We are not responsible for the privacy practices of third-party services.
</p>
    </div>
  );
}