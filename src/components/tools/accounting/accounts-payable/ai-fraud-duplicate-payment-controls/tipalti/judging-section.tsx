
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScaleBalanced,
  faShieldHalved,
  faCoins,
  faRocket,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function JudgingSection() {
  const points = [
    { icon: faScaleBalanced, color: "text-[#C83803]", label: "Match Operational Scale" },
    { icon: faShieldHalved, color: "text-white", label: "Duplicate Bill Agent" },
    { icon: faCoins, color: "text-[#C83803]", label: "Total Cost Of Ownership" },
    { icon: faRocket, color: "text-white", label: "Multi-Currency Scalability" },
    { icon: faClipboardCheck, color: "text-[#C83803]", label: "Fewer Third-Party Plugins" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        When considering Tipalti for AI Fraud &amp; Duplicate Payment Controls, it&#39;s crucial to
        assess how well it aligns with your business needs. Tipalti is designed to streamline&nbsp;
        accounts payable&nbsp;processes by automating
        tasks that are typically manual and error-prone. This includes supplier onboarding, invoice processing,
        and payment reconciliation. For small businesses in Miami-Dade, Broward, and West Palm Beach counties,
        the key is to evaluate whether Tipalti&#39;s capabilities match your operational scale and
        complexity.</p>
      <p className="text-base text-white shadow-text pt-3">
        Tipalti offers a comprehensive solution that integrates various functions into a single platform. This
        integration is particularly beneficial for businesses that handle a high volume of transactions and
        need to ensure compliance with international payment standards. The platform&#39;s&nbsp;
        AI-driven features, such as the Duplicate Bill Detection Agent,
        enhance fraud controls by identifying anomalies early. This not only reduces the risk of fraud but also
        minimizes overpayments, safeguarding your financial operations.</p>
      <p className="text-base text-white shadow-text pt-3">
        Pricing is a critical factor for small businesses. As of October 20, 2026, Tipalti&#39;s&nbsp;<a id={`tools-accounting-fraud-controls-tipalti-judging-pricing-source${idSuffix}`} href="https://tipalti.com/pricing/" target="_blank" rel="noopener noreferrer" className="text-[#C83803] hover:underline">pricing page</a>&nbsp;lists
        Accounts Payable starting at $99 per month, plus transaction fees, with custom quotes for larger
        organizations. It&#39;s important to weigh the cost against the potential savings from
        reduced errors and improved efficiency. Businesses should consider the total cost of ownership, which
        includes setup, integration, and ongoing support. Tipalti&#39;s ability to automate complex processes
        can lead to significant time savings, which is a tangible benefit that can offset initial investment
        costs.</p>
      <p className="text-base text-white shadow-text pt-3">
        Another consideration is the scalability of Tipalti. As your business grows, the platform can scale
        with you, accommodating more complex workflows and larger transaction volumes. This is particularly
        important for businesses planning to expand their operations or enter new markets. Tipalti&#39;s
        unified global infrastructure supports multi-currency transactions and compliance with local
        regulations, making it a viable option for businesses with international dealings.</p>
      <p className="text-base text-white shadow-text pt-3">
        Businesses evaluating Tipalti should also consider how it compares to other solutions in the market.
        While some platforms may offer lower upfront costs, they might not provide the same level of
        integration and automation. Tipalti&#39;s end-to-end automation and built-in compliance features set
        it apart by reducing the need for multiple third-party plugins, which can complicate processes and
        increase costs.</p>
      <p className="text-base text-white shadow-text pt-3">
        In conclusion, when judging Tipalti, focus on the alignment of its features with your business needs,
        the scalability of the platform, and the potential return on investment. While the initial cost might
        be a consideration, the long-term benefits of streamlined operations and reduced fraud risk can provide
        substantial value. For small businesses in the specified counties, Tipalti offers a robust solution to
        enhance financial operations and control.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="judging-tipalti-fit-and-pricing-considerations">
                Judging Tipalti: Fit and Pricing Considerations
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="judging-tipalti-fit-and-pricing-considerations-lg">
                Judging Tipalti: Fit and Pricing Considerations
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
