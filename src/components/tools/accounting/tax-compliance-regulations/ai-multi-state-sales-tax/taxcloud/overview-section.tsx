import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faScaleBalanced,
  faShieldHalved,
  faClock,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function OverviewSection() {
  const points = [
    { icon: faChartLine, color: "text-[#C83803]", label: "Multi-State Sales Growth" },
    { icon: faScaleBalanced, color: "text-white", label: "Economic Nexus Compliance" },
    { icon: faShieldHalved, color: "text-[#C83803]", label: "Audit Risk Protection" },
    { icon: faClock, color: "text-white", label: "Hours Saved Weekly" },
    { icon: faRocket, color: "text-[#C83803]", label: "Automated Tax Filing" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        A South Florida retailer lands a big new account in New York, pushes a holiday promotion online, and
        watches sales spike. The team celebrates, until the monthly close reveals a problem nobody saw coming.
        Spanning just a few dozen out-of-state orders, their year-to-date total quietly tripped the $100,000
        threshold in two states. That single milestone means they have a&nbsp;<Link id={`tools-accounting-ai-multi-state-sales-tax-taxcloud-overview-ai-multi-state-sales-tax${idSuffix}`} href="/use-cases/accounting/tax-compliance-regulations/ai-multi-state-sales-tax" className="text-[#C83803] hover:underline">AI Multi-State Sales Tax</Link>. Suddenly,
        they must register, collect, and file sales tax in states where they have no office, no staff, and no
        local accountant. What started as a win now threatens to paralyze the entire back office.</p>
      <p className="text-base text-white shadow-text pt-3">
        This is where the real cost of manual compliance shows up. Most small businesses in Miami-Dade, Broward,
        and West Palm Beach run lean. They do not have a tax department or a dedicated compliance officer.
        Tracking economic nexus means monitoring complicated rules in over 11,000 tax jurisdictions, each with
        its own filing deadlines, transaction tests, and penalty structures. A missed registration or late
        filing triggers automatic fines. Reporting errors or under-collecting tax can leave a business exposed
        to years of back taxes and aggressive audit action. Staff end up spending full days pulling data from
        Shopify, Amazon, and QuickBooks, sorting through mismatched sales reports, and second-guessing whether
        they even owe tax in each state. Each month brings new risk, wasted hours, and mounting anxiety about
        what might have slipped through the cracks.</p>
      <p className="text-base text-white shadow-text pt-3">
        AI Multi-State Sales Tax is not a theoretical problem. For small businesses selling online or across
        state lines, it is the single biggest compliance risk that can stall growth overnight. Crossing a
        state’s revenue or transaction threshold happens fast, often long before a team has the systems or
        processes to handle it. Without affordable, automated tax software, managing this manually means falling
        behind. The result: stunted expansion, unexpected costs, and a constant threat of audit that keeps
        owners up at night.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses in South Florida looking to scale across state borders, the answer is to automate nexus
        tracking, rate calculations, and filings. Intelligent compliance platforms now monitor every channel,
        alert you as thresholds approach, and file on time in every state, turning a complex, high-stakes burden
        into a routine workflow. This lets you focus on growth, not on navigating tax traps. Geek @ Your Spot LLC
        helps small businesses in Broward, Miami-Dade, and Palm Beach counties implement these solutions, so
        AI Multi-State Sales Tax stops being a roadblock and starts being just another box checked.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="overview" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Overview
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
              <h2 id="overview-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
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
