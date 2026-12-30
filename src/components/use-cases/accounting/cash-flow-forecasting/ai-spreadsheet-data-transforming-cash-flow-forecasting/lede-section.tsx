import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faClock,
  faBolt,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function LedeSection() {
  const points = [
    { icon: faBuilding, color: "text-[#C83803]", label: "Unified Bank & ERP Data" },
    { icon: faClock, color: "text-white", label: "No More Stale Exports" },
    { icon: faBolt, color: "text-[#BF5934]", label: "Real-Time Ledger Insights" },
    { icon: faCompass, color: "text-[#C83803]", label: "Clear Cash Runway" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Take the example of Maria, a small business owner in Miami who starts every Monday morning by piecing
        together her company&#39;s cash flow. She logs into multiple bank accounts, exports data from
        her&nbsp;<GlossaryLink slug="erp">ERP</GlossaryLink>&nbsp;system, and wrestles with outdated Excel
        spreadsheets. By the time she sorts through the figures, they’re already stale. This manual process leaves
        her with a rearview mirror perspective, unable to confidently plan her next business move.</p>
      <p className="text-base text-white shadow-text pt-3">
        AI Spreadsheet Data offers a solution by shifting the focus from outdated figures to real-time
        insights. Instead of spending hours on manual data entry and reconciliation, businesses can now access
        up-to-the-minute financial forecasts directly from their ledgers. This means Maria can see her cash runway
        clearly before making decisions that impact her business&#39;s future.</p>
      <p className="text-base text-white shadow-text pt-3">For a shorter overview, read <Link id={`use-cases-accounting-spreadsheet-data-lede-blog-2${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-spreadsheet-data-transforms-cash-flow-forecasting" className="text-[#C83803] hover:underline">Automated Spreadsheets for Cash Flow</Link> on our blog.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="real-time-clarity-for-better-business-decisions" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Real-Time Clarity for Better Business Decisions
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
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
              <h2 id="real-time-clarity-for-better-business-decisions-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Real-Time Clarity for Better Business Decisions
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
