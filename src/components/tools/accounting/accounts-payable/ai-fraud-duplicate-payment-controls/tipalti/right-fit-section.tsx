import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faScaleBalanced,
  faMagnifyingGlass,
  faHandshake,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "High-Volume SMB Fit" },
    { icon: faScaleBalanced, color: "text-white", label: "Weigh Scope & Cost" },
    { icon: faMagnifyingGlass, color: "text-[#C83803]", label: "Assess Current Pain Points" },
    { icon: faHandshake, color: "text-white", label: "Local Configuration Support" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Book A Free Consultation" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Tipalti is best suited for small to medium-sized businesses that handle a significant number of
        transactions and require robust fraud prevention and payment processing capabilities. Its comprehensive
        features, such as AI-powered fraud detection and automated
        invoice management, make it ideal for businesses looking to streamline operations and reduce manual
        workload. For companies facing challenges with manual&nbsp;
        accounts payable&nbsp;processes, Tipalti offers a
        transformative solution that can enhance efficiency and accuracy.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Tipalti may not be the best fit for very small businesses with limited transaction volumes or
        those that do not require extensive automation. The platform&#39;s advanced features might be more
        than what a small operation needs, potentially leading to underutilization of the system. Businesses
        with minimal international dealings might also find some of Tipalti&#39;s global payment features
        unnecessary.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses considering Tipalti, the next step is to evaluate their specific needs and compare them
        against the platform’s capabilities. This involves assessing current pain points in the accounts
        payable process and determining how Tipalti can address these issues. A thorough analysis of the
        potential time and cost savings, as well as the reduction in fraud risk, will help in making an
        informed decision.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC, as a local consultancy, can assist businesses in the West Palm Beach, Broward, and
        Miami-Dade counties with the implementation of Tipalti. They offer expertise in configuring the
        platform to fit the unique needs of each business, ensuring seamless integration with existing systems.
        Their local presence means they understand the specific challenges faced by businesses in the area and
        can provide tailored support.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, Tipalti is a powerful tool for businesses seeking to automate their accounts payable
        processes and enhance fraud controls. For those unsure about the fit, consulting with Geek @ Your Spot LLC
        can provide clarity and guidance. They can help determine if Tipalti is the right choice and support
        the transition to an automated system, ensuring that the business reaps the full benefits of the
        platform.</p>
      <p className="text-base text-white shadow-text pt-3">
        <a href="#consultationAppointment2xl" id={`tools-accounting-fraud-controls-tipalti-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          Book your free consultation
        </a>.</p>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-accounting-accounts-payable-ai-fraud-duplicate-payment-controls-tipalti-xlink-blog${idSuffix}`} href="/blog/accounting/accounts-payable/how-ai-streamlines-fraud-detection-in-accounts-payable" className="text-[#C83803] hover:underline">AI Accounts Payable Fraud Detection</Link> credits Tipalti with the fuzzy matching step, comparing a new invoice’s amount and vendor name against history to catch a near-duplicate before it is paid, and with joining fraud detection to supplier onboarding and compliance checks in one flow suited to high transaction volumes. It adds that these systems need setup, maintenance and staff who can read the alerts, costs a smaller business has to weigh. Our <Link id={`tools-accounting-accounts-payable-ai-fraud-duplicate-payment-controls-tipalti-xlink-pillar${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-fraud-duplicate-payment-controls" className="text-[#C83803] hover:underline">AI Fraud &amp; Duplicate Payment Controls</Link> guide gives the assessment, from goals and a data check to a pilot, that decides whether Tipalti’s scope is justified for yours.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-tipalti-right-for-your-business">
                Is Tipalti Right for Your Business?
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-tipalti-right-for-your-business-lg">
                Is Tipalti Right for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
