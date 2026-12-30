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
        Invoiced is particularly well-suited for small to mid-sized businesses in sectors such as technology,
        healthcare, and professional services. These businesses often face challenges with manual accounts
        receivable processes, which can be time-consuming and prone to errors. By automating these tasks, Invoiced
        helps businesses save time and reduce the risk of human error, allowing them to focus on strategic growth.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Invoiced may not be the best fit for businesses that require highly customized solutions or those
        with complex billing needs that go beyond standard accounts receivable processes. For these companies, a
        more tailored solution might be necessary to meet specific operational requirements.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses considering Invoiced, it&#39;s essential to evaluate how the platform integrates with
        existing systems and whether its features align with their financial objectives. Small businesses in the
        specified counties can benefit from Geek @ Your Spot LLC&#39;s expertise in implementing Invoiced, ensuring a
        smooth transition and effective use of the platform&#39;s capabilities.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC offers comprehensive support, from initial setup to ongoing management, helping businesses
        leverage Invoiced to its full potential. This includes configuring the platform to match specific business
        needs, training staff, and providing insights into optimizing accounts receivable processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, businesses should weigh the benefits of automation against their current processes and consider
        the long-term impact on efficiency and cash flow. Invoiced provides a robust solution for those looking to
        streamline their AI accounts receivable operations, but it&#39;s crucial to ensure it aligns with the
        company&#39;s overall financial strategy.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-accounts-receivable-invoiced-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>About how many invoices do you send a month?</li>
        <li>How do customers usually pay you?</li>
        <li>What is the hardest part of collecting?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Invoiced’s case rests on follow-up emails that match each client’s payment history, and our post <Link id={`tools-accounting-cash-flow-forecasting-ai-accounts-receivable-invoiced-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-accounts-receivable-can-transform-your-cash-flow" className="text-[#C83803] hover:underline">Automated Receivables and Cash Flow</Link> describes how that humanized cadence keeps reminders professional while collections speed up. The post is also clear that automation leaves disputes, payment discrepancies and client-specific terms for a person to resolve, which is work Invoiced’s sequences hand back to your team rather than remove. For the technology, healthcare and professional services firms Invoiced suits, the data check and the stakeholder training in our <Link id={`tools-accounting-cash-flow-forecasting-ai-accounts-receivable-invoiced-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-accounts-receivable" className="text-[#C83803] hover:underline">AI Accounts Receivable</Link> guide decide who owns those exceptions before the first sequence is switched on.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="who-benefits-most-from-invoiced-and-what-to-consider">
                Who Benefits Most from Invoiced, and What to Consider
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="who-benefits-most-from-invoiced-and-what-to-consider-lg">
                Who Benefits Most from Invoiced, and What to Consider
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
