import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLayerGroup,
  faNetworkWired,
  faScaleBalanced,
  faMagnifyingGlass,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faLayerGroup, color: "text-[#C83803]", label: "High Invoice Volume" },
    { icon: faNetworkWired, color: "text-white", label: "Complex Vendor Networks" },
    { icon: faScaleBalanced, color: "text-[#BF5934]", label: "Cost-Benefit Analysis" },
    { icon: faMagnifyingGlass, color: "text-[#C83803]", label: "Real-Time Anomaly Checks" },
    { icon: faClipboardCheck, color: "text-white", label: "Supports Regular Audits" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Implementing AI Fraud &amp; Duplicate Payment Controls can be transformative, but it isn&#39;t
        a one-size-fits-all solution. For businesses in Miami-Dade, Broward, and West Palm Beach counties,
        understanding when this approach is appropriate is crucial. The right call hinges on several factors,
        including the volume of transactions, the complexity of your&nbsp;
        accounts payable&nbsp;processes, and your
        current risk exposure to fraud and errors.</p>
      <p className="text-base text-white shadow-text pt-3">
        Small businesses with high transaction volumes and complex vendor networks often benefit the most.
        The automation of fraud detection and duplicate payment controls can significantly reduce manual
        errors and streamline operations. If your team spends a considerable amount of time manually
        verifying invoices or if you&#39;ve experienced financial losses due to fraud, automation could be a
        game-changer. Tools like&nbsp;
        <Link id={`use-cases-accounting-fraud-controls-fit-medius${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-fraud-duplicate-payment-controls/medius" className="text-[#C83803] hover:underline">
          Medius
        </Link>&nbsp;and&nbsp;
        <Link id={`use-cases-accounting-fraud-controls-fit-tipalti${idSuffix}`}
          href="/tools/accounting/accounts-payable/ai-fraud-duplicate-payment-controls/tipalti" className="text-[#C83803] hover:underline">
          Tipalti
        </Link>&nbsp;offer robust solutions that integrate seamlessly with existing workflows, providing
        real-time anomaly detection and automated approval processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, if your business handles a low volume of invoices or if your current processes are
        straightforward and effective, the investment in such sophisticated systems might not yield
        significant returns. For these businesses, the cost and effort to implement such systems may outweigh
        the benefits. It&#39;s essential to conduct a thorough cost-benefit analysis to determine if the
        potential savings and efficiencies justify the investment.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you decide to proceed with automation, the next steps involve choosing the right technology and
        planning for integration. This is where the expertise of Geek @ Your Spot LLC becomes invaluable. They
        offer a structured approach that begins with a free consultation to align the automation strategy
        with your business objectives. This ensures that the tools selected are not only suitable but also
        scalable to meet future needs.</p>
      <p className="text-base text-white shadow-text pt-3">
        Expectations from implementing AI Fraud &amp; Duplicate Payment Controls should be clear from
        the outset. Businesses can anticipate a reduction in processing times, enhanced accuracy in payments,
        and improved compliance with financial regulations. Moreover, the ability to prevent fraud
        proactively can safeguard financial assets and enhance trust with stakeholders.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the decision to implement these controls should be based on a comprehensive
        understanding of your business&#39;s specific needs and the potential impact of automation. Engage
        with a partner like Geek @ Your Spot LLC to ensure that the transition is smooth and that the systems put
        in place are tailored to deliver tangible results.</p>
      <p className="text-base text-white shadow-text pt-3">
        <a href="#consultationAppointment2xl" id={`use-cases-accounting-fraud-controls-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          Book your free consultation
        </a>.</p>
      <p className="text-base text-white shadow-text pt-3">
        Before you weigh the cost of these controls, read what manual accounts payable is already costing you. Our post <Link id={`use-cases-accounting-accounts-payable-ai-fraud-duplicate-payment-controls-xlink-blog${idSuffix}`} href="/blog/accounting/accounts-payable/how-ai-streamlines-fraud-detection-in-accounts-payable" className="text-[#C83803] hover:underline">AI Accounts Payable Fraud Detection</Link> puts figures on it, small businesses losing 5% to 10% of annual revenue to fraud and errors and duplicate payments alone taking 1.5% to 3% of outward disbursements, and then goes through the three mechanisms that stop it: OCR capture, fuzzy matching on near-identical amounts and vendor names, and three-way matching against purchase orders and receipts. It is just as clear about the limits, that no system guarantees 100% prevention and that poor data produces false positives, which is why the controls belong inside regular audits rather than replacing them.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="determining-the-right-fit-for-ai-fraud-duplicate-payment-controls" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Determining the Right Fit for AI Fraud &amp; Duplicate Payment Controls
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
              <h2 id="determining-the-right-fit-for-ai-fraud-duplicate-payment-controls-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Determining the Right Fit for AI Fraud &amp; Duplicate Payment Controls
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
