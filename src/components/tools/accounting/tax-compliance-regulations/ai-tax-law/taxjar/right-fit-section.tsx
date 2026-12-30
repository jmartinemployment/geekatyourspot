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
        TaxJar is ideally suited for small to mid-sized businesses that operate across multiple states and need
        to manage complex sales tax obligations. Its automation capabilities are particularly beneficial for
        businesses without a dedicated tax team, allowing them to offload the burdensome task
        of&nbsp;tax compliance&nbsp;to a reliable system. The
        platform&#39;s ability to integrate seamlessly with popular e-commerce platforms makes it an excellent
        choice for online retailers looking to streamline their operations.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, TaxJar may not be the best fit for businesses that operate solely within a single state with
        straightforward tax requirements. For these companies, the comprehensive features of TaxJar might be
        more than necessary, and a simpler solution could suffice. Additionally, businesses that have highly
        customized sales processes or niche requirements might need to explore whether TaxJar&#39;s integrations
        can accommodate their specific needs.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses considering TaxJar, the next step is to evaluate how its features align with their
        specific tax compliance challenges. Geek @ Your Spot LLC, located in West Palm Beach, Broward, and
        Miami-Dade counties, offers expert implementation services to ensure that TaxJar is configured to meet
        the unique needs of your business. This local expertise is invaluable in navigating the nuances of
        regional tax laws and ensuring a smooth transition to automated compliance.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC provides a comprehensive implementation strategy that includes data mapping, system
        integration, and training for your team. This ensures that your business can fully leverage TaxJar&#39;s
        capabilities without the typical growing pains associated with new software adoption. By partnering with
        Geek @ Your Spot LLC, businesses gain access to a wealth of local knowledge and technical expertise, making
        the transition to TaxJar as seamless as possible.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the decision to implement TaxJar should be based on a thorough assessment of your
        business&#39;s current tax compliance processes and future needs. For those ready to embrace automation
        and reduce the time spent on tax-related tasks, TaxJar offers a compelling solution that can
        significantly enhance operational efficiency and compliance accuracy.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-accounting-complex-changing-laws-taxjar-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Where do you sell: globally, the USA, or Florida? Which counties or cities do you sell in?</li>
        <li>Do you sell anything that might be taxed differently, such as software or services?</li>
        <li>Who handles your sales tax filing today?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our <Link id={`tools-accounting-tax-compliance-regulations-ai-tax-law-taxjar-xlink-pillar${idSuffix}`} href="/use-cases/accounting/tax-compliance-regulations/ai-tax-law" className="text-[#C83803] hover:underline">AI Tax Law</Link> guide covers the decision that sits ahead of TaxJar’s automated filing and remittance: how much of the compliance process to hand to the system, since full automation cuts manual errors and late fees but demands a robust initial setup and ongoing management. It walks the assessment from transaction volume and jurisdiction count through tool configuration, QuickBooks or Shopify integration, a controlled pilot, and the team training and scheduled reviews that keep the setup current as Florida rates and Sales Tax Holidays change. For a business still defining its sales channels, the guide says to wait, and TaxJar is no exception.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="is-taxjar-the-right-fit-for-your-business" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Is TaxJar the Right Fit for Your Business?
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
              <h2 id="is-taxjar-the-right-fit-for-your-business-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Is TaxJar the Right Fit for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
