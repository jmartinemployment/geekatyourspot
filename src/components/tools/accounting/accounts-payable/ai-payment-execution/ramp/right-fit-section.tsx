import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckDouble,
  faClipboardCheck,
  faEye,
  faGaugeHigh,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

const points = [
  { icon: faGaugeHigh, color: "text-[#C83803]", label: "High-Volume Lean Teams" },
  { icon: faCheckDouble, color: "text-white", label: "Automated GL Reconciliation" },
  { icon: faEye, color: "text-[#C83803]", label: "Real-Time Cash Position" },
  { icon: faUsers, color: "text-white", label: "Guided Setup & Training" },
  { icon: faClipboardCheck, color: "text-[#C83803]", label: "Four-Phase Fit Assessment" },
];
export default function RightFitSection() {
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Ramp is particularly well-suited for small businesses in West Palm Beach, Broward, and Miami-Dade
        counties looking to streamline their accounts payable processes through AI Payment Execution.
        Its features are designed to alleviate the common pain points of manual invoice processing, such as
        data entry errors, approval delays, and fraud risks.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform is ideal for businesses that handle a significant volume of transactions and require a
        system that can automate and simplify these processes. With Ramp, tasks that once required manual
        intervention are transformed into automated workflows, freeing up time and resources for more
        strategic activities. This is particularly beneficial for businesses with limited staff who need to
        maximize efficiency and accuracy.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Ramp might not be the best fit for businesses with very simple or low-volume payment needs,
        where the investment in a comprehensive platform might not yield sufficient benefits. In such cases, a
        simpler solution that focuses solely on basic payment processing might be more cost-effective.</p>
      <p className="text-base text-white shadow-text pt-3">
        For those considering Ramp, the next step is to assess the specific needs of your business and how
        Ramp&#39;s features can meet those needs. This involves looking at your current payment processes,
        identifying inefficiencies, and determining how automation could improve these areas. Geek @ Your Spot LLC
        offers consultation services to help businesses evaluate their needs and implement Ramp effectively,
        ensuring a smooth transition and optimal use of the platform.</p>
      <p className="text-base text-white shadow-text pt-3">
        By leveraging Geek @ Your Spot LLC&#39;s expertise, businesses can ensure that Ramp is configured to
        integrate seamlessly with their existing systems, providing training and support to maximize the
        platform&#39;s benefits. This partnership not only aids in the initial setup but also provides ongoing
        support to adapt to changing business needs.</p>
      <p className="text-base text-white shadow-text pt-3">
        In conclusion, while Ramp offers a powerful solution for AI Payment Execution, it&#39;s
        essential to evaluate whether its capabilities align with your business&#39;s specific requirements.
        By doing so, you can make an informed decision that enhances your operational efficiency and supports
        your business&#39;s growth.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-payment-execution-ramp-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How do you pay vendors today: check, ACH, card or a mix?</li>
        <li>How many payments a month, roughly?</li>
        <li>Who approves a payment before it goes out?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Ramp is where our post <Link id={`tools-accounting-accounts-payable-ai-payment-execution-ramp-xlink-blog${idSuffix}`} href="/blog/accounting/accounts-payable/how-automated-payment-execution-transforms-your-bottom-line" className="text-[#C83803] hover:underline">AI Payment Execution Benefits</Link> closes the loop. After payments go out, it matches each one to its invoice and updates the general ledger, which is the reconciliation step a lean team otherwise does by hand and the place the post locates duplicate and overlooked payments. The post also explains why real-time visibility into the cash position matters to a business deciding what it can spend next. Our <Link id={`tools-accounting-accounts-payable-ai-payment-execution-ramp-xlink-pillar${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-payment-execution" className="text-[#C83803] hover:underline">AI Payment Execution</Link> guide gives the four-phase assessment that tells you whether your transaction volume justifies the platform.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-ramp-right-for-your-business">
                Is Ramp Right for Your Business?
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-ramp-right-for-your-business-lg">
                Is Ramp Right for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
