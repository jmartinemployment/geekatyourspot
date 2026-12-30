import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRobot, faArrowsRotate, faChartPie, faGaugeHigh, faLightbulb } from "@fortawesome/free-solid-svg-icons";

export default function TransformsSection() {
  const points = [
    { icon: faRobot, color: "text-[#C83803]", label: "AI-Driven Data Sync" },
    { icon: faArrowsRotate, color: "text-white", label: "Automated Cash Categorization" },
    { icon: faChartPie, color: "text-[#C83803]", label: "Multi-Dimensional Views" },
    { icon: faGaugeHigh, color: "text-white", label: "Instant Scenario Modeling" },
    { icon: faLightbulb, color: "text-[#C83803]", label: "Actionable Financial Insights" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Cashflowfrog changes the way businesses handle their financial forecasting by removing the manual burden of
        spreadsheet management. Instead of spending hours updating and cross-referencing data, businesses can focus
        on strategic planning. Cashflowfrog automates the integration of accounting data, providing real-time
        insights that are crucial for making informed decisions.</p>
      <p className="text-base text-white shadow-text pt-3">
        One significant advantage is the elimination of manual data entry errors. By automating data imports from
        platforms like QuickBooks and Xero, Cashflowfrog ensures that forecasts are built on accurate, up-to-date
        information. This reduces the risk of errors that often arise from manual spreadsheet handling, saving time
        and improving data reliability.</p>
      <p className="text-base text-white shadow-text pt-3">
        Cashflowfrog also offers detailed cash flow breakdowns by vendor, customer, class, and project. This feature
        allows businesses to drill three levels deep into their forecasts, tracing each figure back to the original
        invoice or bill. This level of detail helps businesses understand what drives their cash flow, enabling them
        to make more precise adjustments and forecasts.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform supports scenario planning, allowing users to model different business situations and see their
        impact on cash flow. Whether it&#39;s hiring a new employee or launching a marketing campaign, businesses
        can test various scenarios without affecting their actual accounting data. This capability helps in planning
        for potential future changes, ensuring that businesses remain agile and prepared.</p>
      <p className="text-base italic text-white shadow-text pt-3">
        &quot;Cash Flow Frog forecasts the same QuickBooks data daily and weekly too, up to three years out, so you
        can run a 13-week cash flow and see which week cash gets tight.&quot;&nbsp;
        <a id={`tools-accounting-spreadsheet-data-cashflowfrog-transforms-source${idSuffix}`}
          href="https://cashflowfrog.com/compare/quickbooks-cash-flow/"
          target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">
          Cash Flow Frog
        </a></p>
      <p className="text-base text-white shadow-text pt-3">
        Cashflowfrog&#39;s integration with tools like&nbsp;<Link id={`tools-accounting-spreadsheet-data-cashflowfrog-transforms-zapier${idSuffix}`} href="/tools/marketing/zapier" className="text-[#0B162A] hover:underline">Zapier</Link>&nbsp;and&nbsp;<GlossaryLink slug="ai" className="text-[#0B162A] hover:underline">AI</GlossaryLink>&nbsp;assistants such as <GlossaryLink slug="chatgpt" className="text-[#0B162A] hover:underline">ChatGPT</GlossaryLink> further streamlines
        operations. These integrations allow for automated projections and updates, reducing the need for constant
        manual oversight. By leveraging these technologies, businesses can maintain an accurate and dynamic view of
        their cash position, leading to better financial management and strategic planning.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="how-cashflowfrog-transforms-ai-spreadsheet-data">
                How Cashflowfrog Transforms AI Spreadsheet Data
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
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
            <div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="how-cashflowfrog-transforms-ai-spreadsheet-data-lg">
                How Cashflowfrog Transforms AI Spreadsheet Data
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
