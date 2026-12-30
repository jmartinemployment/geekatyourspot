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
        Bill is particularly well-suited for small to midsize businesses that need to streamline their AI accounts receivable processes without investing in overly complex systems. Its automated features reduce the
        manual workload, allowing business owners to focus on growth rather than administrative tasks. For companies
        like Maria&#39;s graphic design firm in Miami, this means more time spent on creative work and less on
        chasing payments.</p>
      <p className="text-base text-white shadow-text pt-3">
        Businesses that already use accounting software like QuickBooks or Xero will find Bill&#39;s integration
        capabilities especially beneficial. The two-way sync ensures that all financial activities are automatically
        updated across platforms, reducing the risk of errors and improving financial accuracy. This is ideal for
        businesses that need to maintain tight control over their cash flow without dedicating additional resources
        to manual data entry.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Bill might not be the best fit for enterprises with highly specific needs that require extensive
        customization. While it offers a robust set of features, companies with complex financial operations may
        require a more tailored solution. In such cases, exploring platforms that offer customizable workflows and
        integrations could be more appropriate.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses considering Bill, the next step is to evaluate how its features align with their specific
        needs. Geek @ Your Spot LLC can assist with this assessment, ensuring that the implementation process is smooth
        and tailored to the business&#39;s existing systems. By leveraging Geek @ Your Spot LLC&#39;s expertise,
        businesses can maximize the benefits of Bill&#39;s capabilities, ensuring a successful integration and
        improved financial management.</p>
      <p className="text-base text-white shadow-text pt-3">
        In conclusion, Bill offers a compelling solution for businesses seeking to automate their AI accounts receivable processes. By partnering with Geek @ Your Spot LLC, businesses can ensure that they are making the
        most of this powerful tool, leading to improved cash flow and reduced administrative burdens.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-accounts-receivable-bill-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>About how many invoices do you send a month?</li>
        <li>How do customers usually pay you?</li>
        <li>What is the hardest part of collecting?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Before you commit to Bill’s two-way sync, our post <Link id={`tools-accounting-cash-flow-forecasting-ai-accounts-receivable-bill-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-accounts-receivable-can-transform-your-cash-flow" className="text-[#C83803] hover:underline">Automated Receivables and Cash Flow</Link> shows what the money is actually doing in a manual process: an open balance of $100,000 treated as cash in hand, a $200 invoice chased as hard as a $20,000 one, and a forecast built on best-case payment dates. It then sets the condition for any of these platforms to pay off, Bill included, which is accurate and current data feeding the integration. The four-step assessment in our <Link id={`tools-accounting-cash-flow-forecasting-ai-accounts-receivable-bill-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-accounts-receivable" className="text-[#C83803] hover:underline">AI Accounts Receivable</Link> guide is how we check that your QuickBooks or Xero records meet that condition before the sync goes live.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="who-benefits-most-from-bill-and-next-steps">
                Who Benefits Most from Bill and Next Steps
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="who-benefits-most-from-bill-and-next-steps-lg">
                Who Benefits Most from Bill and Next Steps
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
