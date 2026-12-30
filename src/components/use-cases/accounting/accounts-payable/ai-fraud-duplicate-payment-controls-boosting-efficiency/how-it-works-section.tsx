import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRobot,
  faFileLines,
  faMagnifyingGlass,
  faCheckDouble,
  faShieldHalved,
  faArrowsRotate,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function HowItWorksSection() {
  const points = [
    { icon: faRobot, color: "text-white", label: "1. AI & ML Core" },
    { icon: faFileLines, color: "text-[#0B162A]", label: "2. AI OCR Capture" },
    { icon: faMagnifyingGlass, color: "text-white", label: "3. Fuzzy Matching" },
    { icon: faCheckDouble, color: "text-[#0B162A]", label: "4. Three-Way Matching" },
    { icon: faShieldHalved, color: "text-white", label: "5. Anomaly Detection" },
    { icon: faArrowsRotate, color: "text-[#0B162A]", label: "6. Automated Workflows" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        AI Fraud &amp; Duplicate Payment Controls revolutionize the way businesses handle&nbsp;
        accounts payable. At the core of this solution
        is the integration of AI&nbsp;and&nbsp;
        <GlossaryLink slug="machine-learning" className="text-[#0B162A] hover:underline">machine learning</GlossaryLink>&nbsp;technologies that
        streamline processes and enhance accuracy. The system operates through several key components, each
        designed to tackle specific pain points in AP management.</p>
      <p className="text-base text-white shadow-text pt-3">
        First, AI-Powered OCR Capture technology transforms the way invoices are processed. This tool
        automatically reads incoming invoice PDFs, extracting key data fields with precision. Gone are the
        days of manual entry errors caused by typos or misread figures. This technology ensures that the data
        captured is consistent and accurate, reducing the likelihood of errors that lead to fraud or
        duplicate payments.</p>
      <p className="text-base text-white shadow-text pt-3">
        Next, Algorithmic Fuzzy Matching comes into play. This advanced feature goes beyond basic exact-match
        logic by using algorithms to identify similarities in financial data. It detects near-identical
        dollar amounts, matching dates, and slight vendor name variations that could otherwise pass through
        unnoticed until it&#39;s too late. By catching these discrepancies early, businesses can prevent
        unauthorized payments before they occur.</p>
      <p className="text-base text-white shadow-text pt-3">
        The Automated Three-Way Matching Loops further fortify the system. This process cross-references
        incoming invoices against purchase orders and warehouse receipts in real time. If there is a mismatch
        in line items or quantities, the system immediately quarantines the invoice and alerts management.
        This proactive approach prevents errors from escalating into costly financial discrepancies.</p>
      <p className="text-base text-white shadow-text pt-3">
        Tools like&nbsp;
        <Link id={`use-cases-accounting-fraud-controls-how-medius${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-fraud-duplicate-payment-controls/medius" className="text-[#0B162A] hover:underline">
          Medius
        </Link>,&nbsp;
        <Link id={`use-cases-accounting-fraud-controls-how-tipalti${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-fraud-duplicate-payment-controls/tipalti" className="text-[#0B162A] hover:underline">
          Tipalti
        </Link>,&nbsp;
        <Link id={`use-cases-accounting-fraud-controls-how-stampli${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-invoice-approval-workflows/stampli" className="text-[#0B162A] hover:underline">
          Stampli
        </Link>,&nbsp;
        <Link id={`use-cases-accounting-fraud-controls-how-bill${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-fraud-duplicate-payment-controls/bill" className="text-[#0B162A] hover:underline">
          Bill
        </Link>, and&nbsp;
        <Link id={`use-cases-accounting-fraud-controls-how-ramp${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-payment-execution/ramp" className="text-[#0B162A] hover:underline">
          Ramp
        </Link>&nbsp;are pivotal in implementing these controls. Each offers unique functionalities tailored
        to enhance fraud detection and streamline payment processes. For instance, Medius uses AI-driven
        anomaly detection to identify suspicious patterns, while Tipalti ensures compliance and security
        through robust verification workflows. Stampli&#39;s intuitive interface aids in managing invoices
        seamlessly, and Bill&#39;s predictive algorithms detect potential duplicates before they become
        issues. Ramp excels in automating entire workflows, ensuring that payments are processed efficiently
        and securely.</p>
      <p className="text-base text-white shadow-text pt-3">
        By integrating such technologies, businesses can shift from a reactive to a proactive stance on
        financial management. The system not only prevents fraud and errors but also enhances overall
        efficiency, allowing staff to focus on strategic initiatives rather than administrative burdens.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-ai-fraud-duplicate-payment-controls-work" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How AI Fraud &amp; Duplicate Payment Controls Work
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
              <h2 id="how-ai-fraud-duplicate-payment-controls-work-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How AI Fraud &amp; Duplicate Payment Controls Work
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
