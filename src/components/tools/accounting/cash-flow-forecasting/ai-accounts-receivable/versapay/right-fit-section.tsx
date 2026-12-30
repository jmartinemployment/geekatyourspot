import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faPlug,
  faChartLine,
  faHandshake,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
export default function RightFitSection() {
  const points = [
    { icon: faUsers, color: "text-[#C83803]", label: "Built For SMBs" },
    { icon: faPlug, color: "text-white", label: "QuickBooks & Xero Ready" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Stronger Cash Control" },
    { icon: faHandshake, color: "text-white", label: "Guided Local Onboarding" },
    { icon: faClipboardCheck, color: "text-[#C83803]", label: "Clear Next Steps" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Versapay is ideally suited for small to mid-sized businesses in Miami-Dade, Broward, and West Palm Beach
        counties that are looking to enhance their AI accounts receivable processes. Its comprehensive
        automation features make it an excellent choice for businesses that deal with a high volume of transactions
        and require efficient reconciliation and cash application.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Versapay might not be the best fit for businesses that have minimal accounts receivable activity or
        those that do not rely heavily on&nbsp;ERP&nbsp;systems. For such
        companies, a simpler solution with fewer integration requirements may be more appropriate.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses considering Versapay, the next step is to evaluate their current accounts receivable
        processes and identify specific pain points that need addressing. This evaluation will help determine how
        Versapay&#39;s features can best be utilized to improve efficiency and accuracy.</p>
      <p className="text-base text-white shadow-text pt-3">
        Once a decision is made, engaging with a consultant like Geek @ Your Spot LLC can facilitate a smooth
        implementation. Their expertise in configuring Versapay to fit specific business needs ensures that the
        transition is seamless and effective.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, choosing Versapay offers the potential for significant improvements in cash flow management and
        customer satisfaction. By automating and streamlining accounts receivable processes, businesses can focus
        more on strategic growth rather than administrative tasks.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-accounts-receivable-versapay-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>About how many invoices do you send a month?</li>
        <li>How do customers usually pay you?</li>
        <li>What is the hardest part of collecting?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Versapay’s case is cash application and a single record of every dispute, payment promise and negotiation note, and our post <Link id={`tools-accounting-cash-flow-forecasting-ai-accounts-receivable-versapay-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-accounts-receivable-can-transform-your-cash-flow" className="text-[#C83803] hover:underline">Automated Receivables and Cash Flow</Link> shows where those two things pay off: a communication log that keeps disputed invoices from going stale, and dashboards that let whoever owns receivables monitor collections in real time. The post also sets the limit, since Versapay’s automation still depends on integration with your accounting system and on a person resolving the exceptions it surfaces. The four-step assessment in our <Link id={`tools-accounting-cash-flow-forecasting-ai-accounts-receivable-versapay-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-accounts-receivable" className="text-[#C83803] hover:underline">AI Accounts Receivable</Link> guide weighs whether your transaction volume and ERP dependence justify that setup before anything is configured.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="who-should-choose-versapay-and-next-steps">
                Who Should Choose Versapay and Next Steps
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="who-should-choose-versapay-and-next-steps-lg">
                Who Should Choose Versapay and Next Steps
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
