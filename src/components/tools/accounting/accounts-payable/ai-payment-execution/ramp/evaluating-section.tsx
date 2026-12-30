import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartPie,
  faCoins,
  faGaugeHigh,
  faRobot,
  faScaleBalanced,
} from "@fortawesome/free-solid-svg-icons";

const points = [
  { icon: faGaugeHigh, color: "text-[#C83803]", label: "High-Volume AP Fit" },
  { icon: faCoins, color: "text-white", label: "Free & Scalable Tiers" },
  { icon: faChartPie, color: "text-[#C83803]", label: "Unified Spend Management" },
  { icon: faRobot, color: "text-white", label: "Intelligent Invoice Capture" },
  { icon: faScaleBalanced, color: "text-[#C83803]", label: "Measurable ROI Focus" },
];

export default function EvaluatingSection() {
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        When considering Ramp for AI Payment Execution, small businesses should focus on three main
        areas: fit for their specific needs, the pricing model, and how it compares to other available
        solutions. Ramp offers a robust platform designed to automate and streamline accounts payable
        processes, but it&#39;s essential to determine if its features align with your business
        requirements.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit is crucial. Ramp is tailored for businesses looking to reduce manual work and enhance efficiency in
        their payment processes. Its autonomous AP software transforms manual tasks into automated workflows,
        significantly reducing the time spent on processing invoices and payments. This is particularly
        beneficial for businesses that handle a high volume of transactions and need to maintain accuracy and
        speed without increasing headcount.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ramp&#39;s pricing model is another factor to consider. While the vendor offers a free tier accessible
        for smaller teams, businesses should evaluate the features included at different pricing levels. The
        free tier provides a starting point for businesses new to automation, but as needs grow, the Plus or
        Enterprise tiers might offer additional functionalities that justify the investment. It&#39;s
        important to weigh the cost against the potential savings in time and error reduction.</p>
      <p className="text-base text-white shadow-text pt-3">
        Comparing Ramp to other solutions like&nbsp;<Link id={`tools-accounting-payment-execution-ramp-evaluating-avidxchange${idSuffix}`} href="/tools/accounting/accounts-payable/ai-payment-execution/avidxchange" className="text-[#C83803] hover:underline">AvidXchange</Link>&nbsp;and&nbsp;<Link id={`tools-accounting-payment-execution-ramp-evaluating-bill${idSuffix}`} href="/tools/accounting/accounts-payable/ai-payment-execution/bill" className="text-[#C83803] hover:underline">BILL</Link>, Ramp stands out with its comprehensive
        approach to spend management. It not only automates payments but also integrates expense management
        and procurement tools, offering a unified platform for complete spend control. This integration can be
        a deciding factor for businesses looking to consolidate their financial operations under one roof.</p>
      <p className="text-base text-white shadow-text pt-3">
        Additionally, Ramp&#39;s AI-driven features, such as intelligent invoice capture and automated PO
        matching, provide significant advantages over traditional platforms. These capabilities ensure that
        invoices are processed faster and with greater accuracy, which can be a game-changer for businesses
        struggling with manual data entry and approval bottlenecks.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the decision to choose Ramp should be based on a thorough evaluation of how well its
        features align with your business&#39;s specific needs and goals. Consider the scale of your
        operations, the complexity of your payment processes, and the potential return on investment from
        automating these tasks. By focusing on these factors, businesses can make an informed decision that
        supports their growth and operational efficiency.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="evaluating-ramp-for-ai-payment-execution">
                Evaluating Ramp for AI Payment Execution
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="evaluating-ramp-for-ai-payment-execution-lg">
                Evaluating Ramp for AI Payment Execution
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
