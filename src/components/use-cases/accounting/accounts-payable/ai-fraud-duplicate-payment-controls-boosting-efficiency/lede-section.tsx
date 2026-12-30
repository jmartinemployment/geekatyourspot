import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faCopy,
  faFileInvoiceDollar,
  faClock,
  faSackDollar,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function LedeSection() {
  const points = [
    { icon: faShieldHalved, color: "text-[#C83803]", label: "Real-Time Fraud Controls" },
    { icon: faCopy, color: "text-white", label: "Stop Duplicate Payments" },
    { icon: faFileInvoiceDollar, color: "text-[#BF5934]", label: "Automated PO Matching" },
    { icon: faClock, color: "text-[#C83803]", label: "Cut Processing Time" },
    { icon: faSackDollar, color: "text-white", label: "Reduce Financial Losses" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Every month, small business owners in Miami-Dade, Broward, and West Palm Beach counties face the
        grueling task of managing <GlossaryLink slug="accounts-payable">accounts payable</GlossaryLink>.
        Manual processes are rife with errors, duplicate payments, and the ever-present risk of fraud. These
        businesses often find themselves drowning in paperwork, struggling to verify invoices, and losing
        money to unnoticed duplicate charges. It&#39;s a constant battle against time and accuracy, one that
        drains resources and stalls growth.</p>
      <p className="text-base text-white shadow-text pt-3">
        Enter AI Fraud &amp; Duplicate Payment Controls. By leveraging advanced&nbsp;
        <GlossaryLink slug="ai">AI</GlossaryLink>&nbsp;algorithms, these controls not only detect anomalies
        in real-time but also streamline the entire invoice verification process. Imagine a system that
        automatically flags suspicious invoices, matches purchase orders with receipts, and prevents
        unauthorized transactions before they even happen. This is not a distant dream but a practical
        solution that Geek @ Your Spot LLC is bringing to local businesses.</p>
      <p className="text-base text-white shadow-text pt-3">
        The benefits are concrete: reduced financial losses, fewer manual errors, and a significant cut in
        processing time. Businesses can now focus on growth rather than firefighting administrative issues.
        With automation, the risk of fraud diminishes, compliance improves, and the tedious task of invoice
        management becomes a seamless operation. This page will walk you through how automated controls can
        redefine your&nbsp;<Link id={`use-cases-accounting-fraud-controls-lede-accounts-payable${idSuffix}`} href="/use-cases/accounting/accounts-payable" className="text-[#C83803] hover:underline">accounts payable</Link>, offering peace of mind and allowing your team to redirect their
        efforts to what truly matters.</p>
      <p className="text-base text-white shadow-text pt-3">For a shorter overview, read <Link id={`use-cases-accounting-fraud-controls-lede-blog${idSuffix}`} href="/blog/accounting/accounts-payable/how-ai-streamlines-fraud-detection-in-accounts-payable" className="text-[#C83803] hover:underline">AI Accounts Payable Fraud Detection</Link> on our blog.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="transforming-accounts-payable-with-automated-controls" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Transforming Accounts Payable with Automated Controls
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
              <h2 id="transforming-accounts-payable-with-automated-controls-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Transforming Accounts Payable with Automated Controls
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
