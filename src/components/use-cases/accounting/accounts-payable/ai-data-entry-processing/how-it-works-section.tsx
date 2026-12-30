import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileInvoiceDollar,
  faClipboardCheck,
  faMoneyCheckDollar,
  faArrowsRotate,
} from "@fortawesome/free-solid-svg-icons";

export default function HowItWorksSection() {
  const points = [
    { icon: faFileInvoiceDollar, color: "text-white", label: "1. Automated Data Capture" },
    { icon: faClipboardCheck, color: "text-[#0B162A]", label: "2. Approval Workflow Routing" },
    { icon: faMoneyCheckDollar, color: "text-white", label: "3. Secure Payment Execution" },
    { icon: faArrowsRotate, color: "text-[#0B162A]", label: "4. Accounting System Sync" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Automating accounts payable transforms an inefficient process into a streamlined workflow that
        enhances accuracy, speed, and control. The journey begins with automated data capture, a technology
        that extracts invoice details using tools like&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-how-it-works-dext${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-data-entry-processing/dext" className="text-[#0B162A] hover:underline">
          Dext
        </Link>. This tool converts paper invoices into digital formats and extracts essential data points,
        such as vendor details and amounts, with precision. This step dramatically reduces manual data entry,
        ensuring that information is both accurate and instantly available to the finance team.</p>
      <p className="text-base text-white shadow-text pt-3">
        Once data is captured, it moves to the processing phase. Here, tools like&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-how-it-works-stampli${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-invoice-approval-workflows/stampli" className="text-[#0B162A] hover:underline">
          Stampli
        </Link>&nbsp;take over by automating the&nbsp;<Link id={`use-cases-accounting-data-entry-how-it-works-approval-workflows${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-invoice-approval-workflows" className="text-[#0B162A] hover:underline">approval workflow</Link>. Stampli routes invoices to the right
        approvers based on predefined criteria, minimizing the time spent on manual follow-ups. Approvers
        receive notifications and can review invoices from any device, enabling faster decision-making. This
        automation not only accelerates the approval process but also maintains an audit trail for compliance
        purposes.</p>
      <p className="text-base text-white shadow-text pt-3">
        After approval, the process moves to&nbsp;<Link id={`use-cases-accounting-data-entry-how-it-works-payment-execution${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-payment-execution" className="text-[#0B162A] hover:underline">payment execution</Link>. Solutions like&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-how-it-works-avidxchange${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-data-entry-processing/avidxchange" className="text-[#0B162A] hover:underline">
          AvidXchange
        </Link>&nbsp;ensure payments are processed securely and efficiently. AvidXchange offers multiple
        payment methods, including electronic transfers, which reduce the reliance on paper checks and speed
        up payment cycles. This stage includes automated fraud checks to prevent unauthorized transactions,
        adding a layer of security to the process.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, the integration with accounting software, facilitated by tools like&nbsp;
        <Link id={`use-cases-accounting-ai-data-entry-processing-how-it-works-bill${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-data-entry-processing/bill" className="text-[#0B162A] hover:underline">
          Bill
        </Link>, ensures that all transaction data is seamlessly updated in the company&#39;s financial
        systems. This integration provides real-time visibility into financial operations, allowing
        businesses to maintain accurate records and make informed decisions based on up-to-date information.
        With these tools working together, the entire accounts payable process becomes more efficient,
        reducing errors and freeing up staff to focus on strategic tasks.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-ai-data-entry-processing-works-a-step-by-step-guide" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How AI Data Entry & Processing Works: A Step-by-Step Guide
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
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
              <h2 id="how-ai-data-entry-processing-works-a-step-by-step-guide-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How AI Data Entry & Processing Works: A Step-by-Step Guide
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
