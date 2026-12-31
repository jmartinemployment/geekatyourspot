import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleQuestion } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function FaqSection() {
  return (
    <section className="min-h-screen bg-[#024059] text-white py-5">
      <div className="container">
        <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
          <div className="col-span-12">
            <h2 id="frequently-asked-questions" className="text-white text-[6vw] sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              <FontAwesomeIcon icon={faCircleQuestion} className="mr-4 inline-block align-middle text-[#C83803]" style={{ width: "0.9em", height: "0.9em" }} />
              Frequently Asked Questions
            </h2>
          </div>
          <div className="col-span-12">
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is KPI tracking software?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              KPI tracking software helps your business get a clear view of how you are performing. It tracks
              the key numbers and metrics that matter most to your goals.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What are the key features and functionalities of KPI tracking software?
            </h3>
            <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
                <li>A formula builder to create custom KPIs</li>
                <li>KPI alerts so you know when a result is above or below your target</li>
                <li>A central KPI library to keep everything organized</li>
                <li>Tools to rank multiple companies across KPIs for easy performance comparison</li>
            </ul>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What types of KPIs can be tracked using this software?
            </h3>
            <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
                <li>Financial KPIs to check your financial health</li>
                <li>Non-financial KPIs, such as employee or operational targets</li>
                <li>Account watch KPIs, tracking any number from your general ledger</li>
                <li>Tracking KPIs for different divisions or locations</li>
                <li>Formula KPIs, where you set up your own calculations</li>
            </ul>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How does KPI tracking software help businesses measure performance?
            </h3>
            <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
                <li>Groups KPIs by category to assess profitability, activity, efficiency, cash flow, and growth</li>
                <li>Lets you set how important each KPI is, from low to critical</li>
                <li>Measures core business functions like sales, marketing, customer service, staff, and operations</li>
            </ul>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does financial analysis software integrate with accounting systems?
            </h3>
            <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
                <li>Yes, Fathom connects with Xero</li>
                <li>QuickBooks Online and QuickBooks Desktop</li>
                <li>MYOB</li>
                <li>Excel and Google Sheets</li>
                <li>Access Financials UK</li>
            </ul>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is KPI tracking software suitable for all types of businesses?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Fathom is used by small and medium businesses, business advisors, franchises, and groups. If you
              are a small business in Miami-Dade, Broward, or West Palm Beach looking to automate your resource
              planning, this tool is designed to fit your needs.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do I need to replace my existing accounting software like QuickBooks or Xero to use Fathom for advanced planning?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              No, you do not need to replace your current accounting software. Fathom integrates directly with
              platforms like QuickBooks Online, QuickBooks Desktop, Xero, and MYOB. It works as an intelligence
              layer, using your existing financial data to create advanced dashboards and reports without
              changing your daily bookkeeping.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              My business uses multiple entities or separate LLCs across South Florida. Can Fathom handle multi-company consolidation without manual spreadsheets?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes, Fathom is built for easy multi-entity consolidation. It lets you combine financial results
              from multiple businesses automatically, including currency conversion and elimination entries.
              This gives you a single view of your total cash flow, while still letting you drill down into each
              local entity, no more manual spreadsheets.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is a &quot;Three-Way Forecast,&quot; and why does my small business need it instead of a regular budget spreadsheet?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              A regular budget tracks only income and expenses. Fathom’s three-way forecast models your Profit
              &amp; Loss, Balance Sheet, and Cash Flow together. If you project higher sales, Fathom shows how
              that affects your cash, inventory, and receivables, so you can plan growth without risking a cash
              shortfall.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can we simulate local economic shifts, such as hiring a new team or a seasonal revenue drop, before pulling the trigger?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes, Fathom’s scenario planning tools let you build visual what-if models. You can test decisions
              like adding staff or adjusting prices and see the impact on your cash flow for the next 12 to 24
              months. This helps you prepare for seasonal changes or downturns with confidence.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              I don’t have time to read complex financial statements every month. How does Fathom make data actionable for a busy owner?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Fathom includes an AI Commentary Writer that turns your numbers into clear, context-aware text. It
              highlights performance, spots anomalies, and explains the reasons behind your results. Every
              insight links back to your source data, so you get clear answers without digging through reports.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Fathom track non-financial operational metrics, like regional sales volume, billable hours, or customer acquisition costs?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes, you can track custom KPIs alongside your financials. Fathom lets you import non-financial
              data from Excel or Google Sheets, so you can monitor the operational metrics that matter most to
              your business and tie them directly to your bottom line.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How long does it take to implement Fathom, and will it slow down my accounting team?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Fathom can be set up in minutes. It connects securely to your cloud ledger, so your data syncs
              almost instantly. The system runs in the background and does not interrupt your team’s daily work,
              putting management reporting on autopilot.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is our sensitive financial data safe when connecting a system like Fathom to our ledger?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Fathom uses bank-grade encryption and secure <GlossaryLink slug="oauth">OAuth</GlossaryLink> connections to access your data, so your
              accounting credentials are never stored or exposed. Role-based permissions make sure only
              authorized users see specific dashboards or entities.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
