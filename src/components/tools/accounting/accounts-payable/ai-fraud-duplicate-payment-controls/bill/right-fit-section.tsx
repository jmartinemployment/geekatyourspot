import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faScaleBalanced,
  faGears,
  faHandshake,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Built For South Florida SMBs" },
    { icon: faScaleBalanced, color: "text-white", label: "Check Compliance Needs" },
    { icon: faGears, color: "text-[#C83803]", label: "Seamless Data Mapping" },
    { icon: faHandshake, color: "text-white", label: "Local Implementation Partner" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Book A Free Consultation" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Bill is particularly well-suited for small to medium-sized businesses in South Florida that are looking
        to streamline their&nbsp;
        accounts payable&nbsp;processes with AI Fraud &amp; Duplicate Payment Controls. The platform&#39;s ability to automate tedious tasks like invoice
        matching and purchase order reconciliation makes it an attractive option for businesses seeking to
        reduce manual errors and improve efficiency.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Bill may not be the best fit for businesses that require highly customized solutions or those
        with complex, industry-specific needs that go beyond the platform&#39;s current capabilities. Companies
        that operate in highly regulated sectors might need additional compliance features not covered by
        Bill&#39;s standard offerings.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that find Bill a suitable match, the next step is to engage with Geek @ Your Spot LLC,
        an&nbsp;
        AI&nbsp;implementation consultancy based in South Florida. Their
        expertise in configuring Bill to fit seamlessly into existing systems can be invaluable. They provide
        services such as data mapping, integration with current software, and user training to ensure that the
        transition to automated systems is smooth and effective.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC&#39;s local presence in Miami-Dade, Broward, and West Palm Beach counties means they
        understand the unique challenges faced by businesses in this region. Their consultative approach helps
        in maximizing the benefits of Bill, ensuring that the software not only meets current needs but also
        adapts to future changes in business operations.</p>
      <p className="text-base text-white shadow-text pt-3">
        In conclusion, while Bill offers a strong solution for many small businesses, the decision to implement
        it should consider both the current operational needs and future growth plans. Engaging with a
        knowledgeable implementation partner like Geek @ Your Spot LLC can enhance the deployment process, ensuring
        that the business reaps the full benefits of AI fraud and duplicate payment controls.</p>
      <p className="text-base text-white shadow-text pt-3">
        <a href="#consultationAppointment2xl" id={`tools-accounting-fraud-controls-bill-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          Book your free consultation
        </a>.</p>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-accounting-accounts-payable-ai-fraud-duplicate-payment-controls-bill-xlink-blog${idSuffix}`} href="/blog/accounting/accounts-payable/how-ai-streamlines-fraud-detection-in-accounts-payable" className="text-[#C83803] hover:underline">AI Accounts Payable Fraud Detection</Link> sizes the leak Bill’s matching is meant to close: duplicate payments consuming 1.5% to 3% of outward disbursements, with fraud and errors together costing small businesses 5% to 10% of revenue. It places Bill at the integration layer, connecting the controls to an existing ERP so the transition stays simple, and is candid that any control depends on clean data and still belongs inside regular audits. Our <Link id={`tools-accounting-accounts-payable-ai-fraud-duplicate-payment-controls-bill-xlink-pillar${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-fraud-duplicate-payment-controls" className="text-[#C83803] hover:underline">AI Fraud &amp; Duplicate Payment Controls</Link> guide gives the assessment, from objectives through a pilot, that decides whether your volume warrants Bill at all.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-bill-right-for-your-business">
                Is Bill Right for Your Business?
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#024059] text-white py-5 hidden lg:block">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-bill-right-for-your-business-lg">
                Is Bill Right for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
