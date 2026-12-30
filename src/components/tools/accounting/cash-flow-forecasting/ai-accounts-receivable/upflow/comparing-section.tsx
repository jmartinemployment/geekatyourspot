import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faArrowsRotate,
  faComments,
  faScaleBalanced,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function ComparingSection() {
  const points = [
    { icon: faBolt, color: "text-white", label: "Superior Automation Depth" },
    { icon: faArrowsRotate, color: "text-[#0B162A]", label: "Real-Time Ledger Sync" },
    { icon: faComments, color: "text-white", label: "Proactive Client Reminders" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "Predictable Cost Structure" },
    { icon: faLightbulb, color: "text-white", label: "Right-Sized Complexity" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        When considering solutions for AI accounts receivable, small businesses in South Florida often weigh
        several options. Upflow stands out by focusing
        on&nbsp;<GlossaryLink slug="cash-flow-forecasting" className="text-[#0B162A] hover:underline">cash flow
        forecasting</GlossaryLink>&nbsp;based on real payment behaviors, rather than relying on static due dates.
        This approach makes it particularly effective for businesses where incoming cash flows are unpredictable.</p>
      <p className="text-base text-white shadow-text pt-3">
        Unlike some competitors that require manual input of expected inflows, Upflow calculates the percentage of
        invoices collected in the first, second, and third months. This detailed <GlossaryLink slug="cohort-analysis" className="text-[#0B162A] hover:underline">cohort analysis</GlossaryLink> offers a more
        accurate cash flow projection, crucial for businesses dealing with varying payment timelines. For instance,
        a company with net-30 payment terms but a 51-day DSO benefits significantly from a tool like Upflow, which
        accounts for such discrepancies.</p>
      <p className="text-base text-white shadow-text pt-3">
        Many tools in the market, such as&nbsp;<Link id={`tools-accounting-accounts-receivable-upflow-comparing-chaserhq${idSuffix}`} href="/tools/accounting/cash-flow-forecasting/ai-accounts-receivable/chaserhq" className="text-[#0B162A] hover:underline">Chaser</Link>&nbsp;and&nbsp;<Link id={`tools-accounting-accounts-receivable-upflow-comparing-bill${idSuffix}`} href="/tools/accounting/cash-flow-forecasting/ai-accounts-receivable/bill" className="text-[#0B162A] hover:underline">Bill</Link>, cater to smaller teams with simpler needs, focusing
        primarily on invoice follow-ups. These platforms might be adequate for businesses that require basic
        reminders and collections. However, they may fall short when it comes to the comprehensive forecasting and
        integration capabilities that Upflow provides.</p>
      <p className="text-base text-white shadow-text pt-3">
        Upflow&#39;s integration
        with&nbsp;ERP&nbsp;systems
        ensures that forecasts are always current, eliminating the need for manual data entry or outdated exports.
        This feature is particularly beneficial for scaling businesses that need to maintain accuracy and efficiency
        as they grow. In contrast, some tools that lack deep ERP integration may lead to discrepancies between cash
        flow projections and actual financial data.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses considering larger, more complex platforms like HighRadius or Quadient, the choice often
        hinges on the need for extensive features and the company&#39;s capacity to handle a more involved
        implementation process. These platforms offer robust capabilities but can be overkill for mid-sized
        businesses that do not require such depth. Upflow offers a balanced solution, providing advanced features
        without the heavy lift associated with enterprise-level systems.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the choice of an AI accounts receivable solution should reflect the specific needs and
        scale of the business. For those in Miami-Dade, Broward, and West Palm Beach counties, Upflow provides a
        compelling mix of detailed forecasting, real-time data integration, and user-friendly implementation, making
        it a strong contender in the market.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="comparing-upflow-to-other-ai-accounts-receivable-solutions">
                Comparing Upflow to Other AI Accounts Receivable Solutions
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="comparing-upflow-to-other-ai-accounts-receivable-solutions-lg">
                Comparing Upflow to Other AI Accounts Receivable Solutions
              </h2>
              {body("-lg")}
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
