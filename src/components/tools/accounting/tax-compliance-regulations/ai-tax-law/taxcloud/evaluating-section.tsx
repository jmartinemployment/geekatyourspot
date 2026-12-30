import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoins,
  faChartPie,
  faClipboardCheck,
  faFilter,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function EvaluatingSection() {
  const points = [
    { icon: faCoins, color: "text-white", label: "Predictable Cost Structure" },
    { icon: faChartPie, color: "text-[#0B162A]", label: "Volume-Based Fit Check" },
    { icon: faClipboardCheck, color: "text-white", label: "Feature-to-Need Alignment" },
    { icon: faFilter, color: "text-[#0B162A]", label: "Jurisdiction Scope Review" },
    { icon: faLightbulb, color: "text-white", label: "Clear ROI Assessment" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Choosing the
        right&nbsp;tax
        compliance&nbsp;solution requires careful consideration of how well the tool fits your
        business needs and its pricing model. TaxCloud is designed to meet the needs of small to mid-sized
        businesses, particularly those operating in multi-state environments. Its comprehensive feature set
        makes it a strong contender for businesses looking to streamline their tax compliance processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        One of the key factors to consider when evaluating TaxCloud is its fit for your business size and
        industry. The platform is particularly well-suited for e-commerce businesses and those with complex
        sales tax obligations across multiple jurisdictions. Its ability to automate tax calculations and
        filings can save businesses significant time and reduce the risk of errors.</p>
      <p className="text-base text-white shadow-text pt-3">
        TaxCloud&#39;s pricing model is another important aspect to consider. The platform offers custom pricing
        based on company size and transaction volume, making it scalable as your business grows. This
        flexibility ensures that you only pay for what you need, without overcommitting to features that may not
        be necessary for your current operations.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses concerned about support and service, TaxCloud provides U.S.-based <GlossaryLink slug="customer-support" className="text-[#0B162A] hover:underline">customer support</GlossaryLink>, which
        is highly responsive and knowledgeable about sales tax compliance. This support is crucial for
        businesses that may need assistance with complex tax issues or integrations with other platforms.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC enhances the value of TaxCloud by offering tailored implementation services. Their
        expertise in configuring TaxCloud to fit your specific business environment ensures that you maximize
        the platform&#39;s capabilities. They assist with data mapping, integration with existing systems, and
        provide training to ensure your team is comfortable using the tool.</p>
      <p className="text-base text-white shadow-text pt-3">
        In conclusion, evaluating TaxCloud involves assessing its fit for your business&#39;s specific tax
        compliance needs and understanding its pricing model. With its scalable features and supportive <GlossaryLink slug="customer-service" className="text-[#0B162A] hover:underline">customer service</GlossaryLink>, TaxCloud offers a compelling solution for businesses looking to simplify their tax compliance
        processes. Geek @ Your Spot LLC&#39;s implementation services further enhance the platform&#39;s value,
        ensuring a smooth transition and effective use of the tool.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="evaluating-taxcloud-s-fit-and-pricing-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Evaluating TaxCloud&#39;s Fit and Pricing Model
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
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
              <h2 id="evaluating-taxcloud-s-fit-and-pricing-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Evaluating TaxCloud&#39;s Fit and Pricing Model
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
