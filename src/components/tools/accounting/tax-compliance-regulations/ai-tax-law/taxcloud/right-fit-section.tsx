import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faChartLine,
  faUserCheck,
  faHandshake,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
export default function RightFitSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "Right-Sized for Growth" },
    { icon: faChartLine, color: "text-white", label: "Multi-State Seller Fit" },
    { icon: faUserCheck, color: "text-[#C83803]", label: "Tailored Expert Guidance" },
    { icon: faHandshake, color: "text-white", label: "Guided Stack Evaluation" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Book Your Consultation" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        TaxCloud is ideally suited for small to mid-sized businesses, particularly those in the e-commerce
        sector or those with multi-state sales operations. Its features are designed to
        simplify&nbsp;tax compliance&nbsp;for businesses that
        may not have the resources for dedicated tax teams or the budget for high-cost enterprise solutions.</p>
      <p className="text-base text-white shadow-text pt-3">
        Businesses operating in the U.S. and Canada will find TaxCloud&#39;s capabilities particularly
        beneficial, as it supports compliance across thousands of jurisdictions with real-time updates and nexus
        tracking. Companies that frequently change their sales channels or expand into new states will
        appreciate TaxCloud&#39;s automated updates and alerts, which help avoid compliance pitfalls.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, TaxCloud may not be the best fit for businesses with a heavy focus on international sales or
        those requiring complex VAT solutions. For these companies, a platform with broader global capabilities
        or specific VAT management features might be more appropriate.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses considering TaxCloud, the next step is to assess their current tax compliance needs and
        how these align with TaxCloud&#39;s offerings. Geek @ Your Spot LLC can assist in this evaluation, providing
        insights into how TaxCloud can integrate with existing systems and improve compliance processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        Engaging with Geek @ Your Spot LLC offers the advantage of a tailored implementation strategy, ensuring that
        TaxCloud is configured to meet specific business needs. This consultancy can guide businesses through
        data mapping, system integration, and staff training, ensuring a smooth transition to automated tax
        compliance.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, businesses should consider scheduling a consultation with Geek @ Your Spot LLC to explore how
        TaxCloud can address their tax compliance challenges and support their growth objectives. This step will
        provide clarity on the benefits and potential return on investment that TaxCloud can offer.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-accounting-complex-changing-laws-taxcloud-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Where do you sell: globally, the USA, or Florida? Which counties or cities do you sell in?</li>
        <li>Do you sell anything that might be taxed differently, such as software or services?</li>
        <li>Who handles your sales tax filing today?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Before TaxCloud is connected to QuickBooks or Shopify, our <Link id={`tools-accounting-tax-compliance-regulations-ai-tax-law-taxcloud-xlink-pillar${idSuffix}`} href="/use-cases/accounting/tax-compliance-regulations/ai-tax-law" className="text-[#C83803] hover:underline">AI Tax Law</Link> guide describes the sequence that decides whether it should be: an analysis of your current compliance status for overlooked nexus thresholds, a choice about the scope of automation, data integration that normalizes sales from every channel into one audit-ready format, and a pilot that measures the return before full deployment. It also draws the line the guide holds to, that a business crossing county lines in Miami-Dade, Broward and Palm Beach gains from real-time calculation across more than 13,000 jurisdictions, while a local bakery selling inside city limits does not need it.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-should-use-taxcloud-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Should Use TaxCloud and What to Do Next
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
              <h2 id="who-should-use-taxcloud-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Should Use TaxCloud and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
