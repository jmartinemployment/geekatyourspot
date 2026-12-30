
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckDouble,
  faArrowsRotate,
  faPlug,
  faCoins,
  faDatabase,
} from "@fortawesome/free-solid-svg-icons";

export default function DataIntegrationSection() {
  const points = [
    { icon: faCheckDouble, color: "text-white", label: "Validated Data Integrity" },
    { icon: faArrowsRotate, color: "text-[#0B162A]", label: "Live Accounting Sync" },
    { icon: faPlug, color: "text-white", label: "ERP & Bank Connections" },
    { icon: faCoins, color: "text-[#0B162A]", label: "Multi-Entity Granularity" },
    { icon: faDatabase, color: "text-white", label: "Unified Data Sources" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Integrating AI spreadsheet data systems into a business environment requires careful consideration of
        both&nbsp;data quality&nbsp;and integration capabilities.
        For a small business in Miami-Dade, Broward, and West Palm Beach counties, this means ensuring that the data
        feeding into the system is accurate, timely, and comprehensive.</p>
      <p className="text-base text-white shadow-text pt-3">
        First, the integrity of data is paramount. This involves validating the consistency and accuracy of the data
        being imported. Tools like Clockwork facilitate this by directly syncing with accounting software such as
        QuickBooks or Xero, ensuring that your financial models are built on live, current data. This eliminates the
        common pitfalls of outdated or manually entered data, which often lead to errors in cash flow projections.</p>
      <p className="text-base text-white shadow-text pt-3">
        Next, businesses need to consider the integration capabilities of their chosen tools. The ability to
        seamlessly connect with existing&nbsp;ERP&nbsp;systems, bank
        accounts, and other financial platforms is crucial. This integration should be as frictionless as possible
        to avoid disruptions in daily operations. Dryrun, for instance, provides robust integration options that
        allow for real-time data synchronization across multiple financial systems, ensuring that updates are
        captured instantly and reflected in cash flow forecasts.</p>
      <p className="text-base text-white shadow-text pt-3">
        Moreover, the system must accommodate the specific needs of the business, such as handling multi-currency
        transactions or consolidating data from multiple entities. Floatapp is designed to manage these complexities
        by providing detailed breakdowns of financial data by vendor, customer, and project, allowing for more
        granular insights into cash flow dynamics.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, the implementation process should include a thorough assessment of the existing data environment.
        This involves identifying any potential data silos and ensuring that all relevant data sources are unified
        within the automated system. Take the Helm excels in this area, offering tools to streamline content and data
        management, ensuring that all necessary information is centralized and easily accessible.</p>
      <p className="text-base text-white shadow-text pt-3">
        By focusing on these key areas, businesses can ensure that their AI spreadsheet data systems provide
        accurate and actionable insights, facilitating better financial decision-making and enhancing overall
        business efficiency.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="data-and-integration-requirements-for-automated-spreadsheet-systems" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Data and Integration Requirements for Automated Spreadsheet Systems
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="data-and-integration-requirements-for-automated-spreadsheet-systems-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Data and Integration Requirements for Automated Spreadsheet Systems
              </h2>
              {body}
            </div>
            <div className="col-span-5 flex items-center justify-center min-h-screen">
              <ul className="flex flex-col items-center gap-8 text-center">
                {points.map((point) => (
                  <li key={point.label} className="flex flex-col items-center">
                    <FontAwesomeIcon
                      icon={point.icon}
                      className={point.color}
                      style={{ width: "5.5rem", height: "5.5rem" }}
                    />
                    <p className="pt-3 text-lg font-bold uppercase tracking-wide text-white shadow-text">
                      {point.label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
