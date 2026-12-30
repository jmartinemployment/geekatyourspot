import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileInvoiceDollar,
  faTriangleExclamation,
  faHourglassHalf,
  faScaleBalanced,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";

export default function RightMoveSection() {
  const points = [
    { icon: faFileInvoiceDollar, color: "text-[#C83803]", label: "High Invoice Volumes" },
    { icon: faTriangleExclamation, color: "text-white", label: "Frequent Entry Errors" },
    { icon: faHourglassHalf, color: "text-[#BF5934]", label: "Delayed Invoice Approvals" },
    { icon: faScaleBalanced, color: "text-[#C83803]", label: "Clear ROI Threshold" },
    { icon: faSliders, color: "text-white", label: "Tailored Workflow Fit" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Automating accounts payable (AP) can be transformative for businesses that struggle with
        time-consuming manual processes, frequent data entry errors, and delayed invoice approvals. If your
        business experiences these pain points, implementing automated solutions like&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-right-move-dext${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-data-entry-processing/dext" className="text-[#C83803] hover:underline">
          Dext
        </Link>,&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-right-move-bill${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-data-entry-processing/bill" className="text-[#C83803] hover:underline">
          Bill
        </Link>, and&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-right-move-avidxchange${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-data-entry-processing/avidxchange" className="text-[#C83803] hover:underline">
          AvidXchange
        </Link>&nbsp;could be the right decision. These tools offer automated data capture and streamlined
        workflows that reduce manual intervention and enhance accuracy.</p>
      <p className="text-base text-white shadow-text pt-3">
        Consider this approach if your team is overwhelmed with high volumes of invoices and struggles with
        maintaining accuracy under pressure. Automation can free your team from repetitive tasks, allowing
        them to focus on strategic initiatives that drive business growth. For example,&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-right-move-stampli${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-invoice-approval-workflows/stampli" className="text-[#C83803] hover:underline">
          Stampli
        </Link>&nbsp;excels at integrating with existing accounting systems to automate invoice approval and
        payment workflows, minimizing delays and errors.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, if your business handles a low volume of invoices or already has efficient manual processes
        in place, the cost and effort of automating may outweigh the benefits. Automation should be pursued
        when there&#39;s a clear return on investment, not just for the sake of technology adoption.</p>
      <p className="text-base text-white shadow-text pt-3">
        Before making a decision, assess your current process bottlenecks and the potential for improvement.
        Evaluate solutions like&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-right-move-melio${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-payment-execution/melio" className="text-[#C83803] hover:underline">
          Melio
        </Link>&nbsp;for their capability to streamline processes without disrupting your existing workflows.
        Each tool has its own strengths, such as Melio&#39;s ability to handle multi-source invoice capture
        efficiently.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the right choice depends on your specific business needs and goals. Consider consulting
        with an AI implementation expert to tailor a solution that fits your organization. For a detailed
        assessment and to explore how automated solutions can benefit your business,&nbsp;
        <a href="#consultationAppointment2xl" id={`use-cases-accounting-ai-data-entry-processing-right-move-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          book a free consultation
        </a>&nbsp;to discuss the next steps.</p>
      <p className="text-base text-white shadow-text pt-3">
        Before you take the accuracy figures above on faith, read what the vendors actually report and where the gains stop. Our post <Link id={`use-cases-accounting-accounts-payable-ai-data-entry-processing-xlink-blog${idSuffix}`} href="/blog/accounting/how-ai-transforms-accounts-payable-automated-data-entry-processing" className="text-[#C83803] hover:underline">AI Data Entry for Accounts Payable</Link> sets out Dext’s over 99% accuracy in structured records and its 31.4 million receipts and invoices processed in a single month, Bill’s claim to halve processing time with AI invoice entry, and AvidXchange’s blend of automated extraction with expert oversight, which the post notes comes with a complex initial setup. It then names the two cases where automation does not pay: low transaction volume, and processes so non-standard that customization raises both the cost and the timeline.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="when-accounts-payable-automation-is-the-right-move" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When Accounts Payable Automation is the Right Move
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="when-accounts-payable-automation-is-the-right-move-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When Accounts Payable Automation is the Right Move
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
