import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faDatabase, faBolt, faEye, faBullseye } from "@fortawesome/free-solid-svg-icons";

export default function OverviewSection() {
  const points = [
    { icon: faChartLine, color: "text-[#C83803]", label: "Real-Time Cash Flow" },
    { icon: faDatabase, color: "text-white", label: "Automated Spreadsheet Data" },
    { icon: faBolt, color: "text-[#C83803]", label: "Drill-Down Granularity" },
    { icon: faEye, color: "text-white", label: "Clear Financial Visibility" },
    { icon: faBullseye, color: "text-[#C83803]", label: "Proactive Strategic Planning" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Imagine a small business owner in Miami-Dade County, staring at a cluttered spreadsheet late into the night.
        Each row holds a piece of their financial puzzle, but the full picture remains elusive. They&#39;re trying
        to forecast their cash flow, but the numbers refuse to align. This is the reality for many small businesses
        struggling with fragmented business metrics. Operational forecasting often breaks down when users can&#39;t
        drill into the specifics of tracking classes, locations, departments, or customer behaviors. These gaps lead
        to missed opportunities, misallocated resources, and financial blind spots.</p>
      <p className="text-base text-white shadow-text pt-3">
        Now picture a different scenario. The same business owner, but this time, armed with automated&nbsp;<Link id={`tools-accounting-spreadsheet-data-cashflowfrog-overview-spreadsheet-data${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-spreadsheet-data" className="text-[#C83803] hover:underline">spreadsheet data</Link>. Instead of sifting through endless rows, they can break down their cash flow forecast by vendor,
        customer, and department with just a few clicks. They can drill three levels deep into any forecasted
        figure, tracing every dollar to its source invoice or bill. This level of detail not only clarifies where
        their money is going but also highlights where it should be going. With tools like Cash Flow Frog,
        businesses can transform their financial outlook from reactive guesswork to proactive planning.</p>
      <p className="text-base text-white shadow-text pt-3">
        AI Spreadsheet Data doesn&#39;t just simplify forecasting; it reshapes it. By integrating with
        existing accounting systems, these tools use real-time data to provide a comprehensive view of cash flow.
        They allow small businesses to see not just the current state of their finances but also to project future
        scenarios with accuracy. This enables business owners to plan strategically, whether it&#39;s deciding on a
        new hire, managing payroll, or navigating a slow sales period. The power of automation lies in its ability
        to turn complex data into simple, actionable insights, empowering businesses to make informed decisions.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview">
                Overview
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview-lg">
                Overview
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
