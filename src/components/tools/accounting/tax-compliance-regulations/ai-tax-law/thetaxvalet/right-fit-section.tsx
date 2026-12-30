import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faChartLine,
  faUserCheck,
  faHandshake,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";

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
        TaxValet is particularly well-suited for small to mid-sized businesses that operate across multiple
        states and struggle with the complexities of sales&nbsp;tax
        compliance. Companies in e-commerce,&nbsp;<GlossaryLink slug="saas">SaaS</GlossaryLink>,
        and other sectors where sales tax regulations frequently change will find TaxValet’s comprehensive
        approach invaluable. Its managed service model is ideal for businesses that lack the internal resources
        to handle the intricate web of tax laws and filings.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, TaxValet may not be the best fit for very small businesses or those operating in a single state
        with straightforward tax obligations. These businesses might find that simpler, less expensive solutions
        suffice for their needs. Additionally, businesses with annual revenues below $1 million might not be
        eligible for TaxValet&#39;s services, as the platform is tailored to handle more complex tax scenarios.</p>
      <p className="text-base text-white shadow-text pt-3">
        For those who do fit the profile, TaxValet offers a seamless transition from manual or semi-automated
        processes to a fully managed service. This transition is facilitated by Geek @ Your Spot LLC, which handles
        the implementation, ensuring that TaxValet integrates smoothly with existing systems. This partnership
        provides businesses with expert guidance and support throughout the setup process, reducing the learning
        curve and minimizing disruptions.</p>
      <p className="text-base text-white shadow-text pt-3">
        The next step for businesses considering TaxValet is to assess their current tax compliance challenges
        and determine whether a managed service could alleviate these burdens. Engaging with Geek @ Your Spot LLC
        can provide valuable insights into how TaxValet can be tailored to meet specific business needs,
        offering a clear path to compliance and peace of mind.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, TaxValet is a strategic choice for businesses ready to offload the complexities of sales tax
        compliance to a trusted partner. By doing so, they can focus on core business activities, confident that
        their tax obligations are being managed by experts.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-accounting-complex-changing-laws-thetaxvalet-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Where do you sell: globally, the USA, or Florida? Which counties or cities do you sell in?</li>
        <li>Do you sell anything that might be taxed differently, such as software or services?</li>
        <li>Who handles your sales tax filing today?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        TaxValet’s managed service is the answer the guide reserves for a specific case, and our <Link id={`tools-accounting-tax-compliance-regulations-ai-tax-law-thetaxvalet-xlink-pillar${idSuffix}`} href="/use-cases/accounting/tax-compliance-regulations/ai-tax-law" className="text-[#C83803] hover:underline">AI Tax Law</Link> guide spells out how to tell if it is yours: a current system producing bottlenecks, frequent errors or missed deadlines, obligations spread across several jurisdictions, and a team that struggles with audit protection and exemption certificate management by hand. The guide’s assessment of transaction volume, jurisdictions and filing complexity also surfaces the other side, since a very small business with straightforward obligations in one jurisdiction will find the setup cost outweighs the benefit, which matches the eligibility note above that businesses under $1 million in annual revenue may not qualify.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-benefits-most-from-taxvalet" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Benefits Most from TaxValet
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
              <h2 id="who-benefits-most-from-taxvalet-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Benefits Most from TaxValet
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
