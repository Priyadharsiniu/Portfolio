export default function experience() {
  return (
    <section id="experience" className="py-20 px-10 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">
        Internship Experience
      </h2>

      <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold">
          IT Intern – Garrett Motion
        </h3>

        <p className="text-blue-600 font-semibold mt-2">
          January 2026 – July 2026
        </p>

        <div className="mt-6">
          <h4 className="text-xl font-semibold mb-3">
            Engineering Function
          </h4>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>
              Worked with Garrett internal engineering applications.
            </li>
            <li>
              Used Oracle SQL Developer for querying and validating data.
            </li>
            <li>
              Performed data migration, validation, and reporting using Excel.
            </li>
          </ul>
        </div>

        <div className="mt-8">
          <h4 className="text-xl font-semibold mb-3">
            IT Infrastructure
          </h4>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>
              Managed enterprise devices using Microsoft Intune.
            </li>
            <li>
              Developed dashboards in Power BI.
            </li>
            <li>
              Automated workflows using Power Automate.
            </li>
            <li>
              Collaborated with cross-functional teams to improve operational efficiency.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}