import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faClipboardCheck,
  faFileContract,
  faGlobe,
  faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";

const points = [
  { icon: faGlobe, color: "text-[#C83803]", label: "120+ Currency Payouts" },
  { icon: faFileContract, color: "text-white", label: "Automated Tax Validation" },
  { icon: faMoneyBillWave, color: "text-[#C83803]", label: "ACH, Wire & Virtual Card" },
  { icon: faChartLine, color: "text-white", label: "Clean Vendor Data ROI" },
  { icon: faClipboardCheck, color: "text-[#C83803]", label: "Scope-First Assessment" },
];
export default function RightFitSection() {
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Tipalti is particularly well-suited for small businesses looking to streamline their AI Payment Execution. If your business deals with multiple currencies and requires robust compliance features,
        Tipalti offers a comprehensive solution. Its ability to automate complex processes like tax compliance
        and supplier onboarding makes it a strong choice for businesses aiming to reduce manual workload and
        focus on growth.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Tipalti may not be ideal for every business. Companies that have minimal international
        transactions or those that already have a well-integrated ERP system might find its features
        redundant. For such businesses, a simpler solution with a more targeted focus might be more
        cost-effective.</p>
      <p className="text-base text-white shadow-text pt-3">
        For those considering Tipalti, the next step is to evaluate how its features can be integrated into
        your current systems. Geek @ Your Spot LLC, an AI implementation consultancy, can assist in this process by
        ensuring seamless integration with your existing tools, such as QuickBooks or other ERP systems. This
        partnership can help tailor Tipalti&#39;s capabilities to your specific needs, maximizing its
        effectiveness.</p>
      <p className="text-base text-white shadow-text pt-3">
        The decision to implement Tipalti should also involve assessing the potential return on investment.
        Consider the time saved on manual processes and the reduction in errors and compliance risks. For many
        small businesses, these benefits can translate into significant cost savings and improved operational
        efficiency.</p>
      <p className="text-base text-white shadow-text pt-3">
        In conclusion, Tipalti offers a robust solution for businesses looking to enhance their payment
        processes. By automating key tasks and integrating with existing systems, it can help businesses
        manage their financial operations more effectively. If your business faces challenges in managing
        multi-currency payments or compliance, Tipalti could be the right fit to drive efficiency and
        growth.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-payment-execution-tipalti-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How do you pay vendors today: check, ACH, card or a mix?</li>
        <li>How many payments a month, roughly?</li>
        <li>Who approves a payment before it goes out?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-accounting-accounts-payable-ai-payment-execution-tipalti-xlink-blog${idSuffix}`} href="/blog/accounting/accounts-payable/how-automated-payment-execution-transforms-your-bottom-line" className="text-[#C83803] hover:underline">AI Payment Execution Benefits</Link> is where Tipalti’s international case is made in numbers: payments in over 120 currencies, automated tax form validation, and ACH, wire and virtual card payments so each supplier is paid the way it requires. The post also ties every outcome to data quality and ongoing management, so that currency breadth pays off only on clean vendor records. Our <Link id={`tools-accounting-accounts-payable-ai-payment-execution-tipalti-xlink-pillar${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-payment-execution" className="text-[#C83803] hover:underline">AI Payment Execution</Link> guide supplies the assessment, from objectives through integration to compliance, that decides whether Tipalti’s scope is warranted for a business of your size.</p>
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
