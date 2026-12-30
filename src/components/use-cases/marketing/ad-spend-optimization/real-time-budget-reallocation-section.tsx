import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate,
  faBolt,
  faMoneyBillTrendUp,
  faPlug,
  faGears,
} from "@fortawesome/free-solid-svg-icons";

export default function RealTimeBudgetReallocationSection() {
  const points = [
    { icon: faArrowsRotate, color: "text-white", label: "Dynamic Budget Shifting" },
    { icon: faBolt, color: "text-[#0B162A]", label: "Instant Trend Response" },
    { icon: faMoneyBillTrendUp, color: "text-white", label: "Maximize Return on Ad Spend" },
    { icon: faPlug, color: "text-[#0B162A]", label: "Unified System Integration" },
    { icon: faGears, color: "text-white", label: "Tailored AI Parameters" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Managing ad budgets effectively is a persistent challenge for marketers. Often, they are stuck with static allocation
        methods that fail to respond to real-time changes in campaign performance. This leads to wasted resources and missed
        opportunities for maximizing ROI. Real-time budget reallocation is a solution that addresses these inefficiencies by
        dynamically adjusting budgets based on live data.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Tools like&nbsp;
        Smartly.io&nbsp;and&nbsp;
        Madgicx&nbsp;are at the forefront of this capability. They use AI algorithms to monitor and analyze campaign
        performance continuously. This allows marketers to shift budgets to high-performing ads or channels instantly,
        without manual intervention. Such automation not only saves time but also significantly enhances the return on ad
        spend (ROAS).</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Geek @ Your Spot LLC helps businesses implement these tools effectively. Our team configures the AI models to align with
        your specific business goals, ensuring that the budget is allocated where it can yield the best results. This
        includes setting up the initial parameters and continuously refining them to adapt to market changes.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Immediate response to market trends, maximizing the impact of ad spend.</li>
        <li>Reduction in manual oversight, freeing up time for strategic planning.</li>
        <li>Enhanced decision-making through data-driven insights.</li>
      </ul>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        In a hypothetical scenario, a retailer using Smartly.io could see their ad spend automatically redirected from a
        poorly performing social media campaign to a more successful search engine ad. This timely adjustment could lead to a
        30% increase in conversion rates, illustrating the tangible benefits of real-time budget reallocation.</p>
      <h3 id={`maximizing-roi-with-ai${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Maximizing ROI with AI</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        The primary goal of real-time budget reallocation is to maximize return on investment. AI-driven platforms like&nbsp;
        Advantage&nbsp;use predictive analytics to anticipate shifts in consumer behavior and adjust budgets accordingly. This
        foresight allows businesses to capitalize on emerging opportunities swiftly.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Geek @ Your Spot LLC customizes these platforms to ensure they integrate seamlessly with your existing marketing
        strategies. By doing so, we help maintain consistency in brand messaging while optimizing for cost-efficiency.</p>
      <h4 id={`integration-with-existing-systems${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Integration with Existing Systems</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Integrating real-time budget reallocation tools with existing&nbsp;<Link id={`use-cases-marketing-ad-spend-optimization-real-time-budget-reallocation-ai-marketing-systems${idSuffix}`} href="/use-cases/marketing" className="text-[#0B162A] hover:underline">marketing systems</Link>&nbsp;is crucial for their effectiveness.
        This integration allows for a unified approach to campaign management, ensuring that all facets of a marketing
        strategy work in harmony.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Platforms like&nbsp;
        HubSpot&nbsp;can be synced with AI tools to streamline workflows, automate data collection, and enhance
        decision-making processes. Geek @ Your Spot LLC specializes in this integration, minimizing disruption and maximizing
        the strategic value of these technologies.</p>
      <h4 id={`customizing-ai-models-for-business-needs${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Customizing AI Models for Business Needs</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Every business has unique needs, and a one-size-fits-all approach to AI implementation often falls short. Geek @ Your Spot LLC tailors AI models to fit the specific requirements of each client, ensuring that the technology delivers
        the maximum possible benefit.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        For instance, a company focused on local markets might prioritize tools that offer geographic targeting capabilities.
        By customizing AI models, we ensure that these nuances are reflected in the budget reallocation strategies, providing
        a competitive edge.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="real-time-budget-reallocation" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Real-Time Budget Reallocation:
              </h2>
            </div>
            <div className="col-span-5"></div>
            <div className="col-span-12">
              {body()}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="real-time-budget-reallocation-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Real-Time Budget Reallocation:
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
