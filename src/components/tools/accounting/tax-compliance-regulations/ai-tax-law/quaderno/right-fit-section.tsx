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
        Quaderno is ideally suited for small to mid-sized digital businesses that operate across multiple
        jurisdictions. Its automated&nbsp;tax
        compliance&nbsp;features are particularly beneficial
        for&nbsp;SaaS&nbsp;companies, e-commerce businesses, and
        digital product creators who sell internationally. These businesses often face the challenge of managing
        complex tax regulations without the resources of larger enterprises.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that rely on platforms like Stripe, PayPal, Shopify, and WooCommerce, Quaderno offers
        seamless integration that simplifies tax compliance. This makes it easier to manage taxes across
        different sales channels without adding manual work. The tool is also beneficial for businesses that
        need to monitor tax thresholds in real-time, ensuring they stay compliant as they grow.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Quaderno may not be the best fit for large multinational corporations with extensive physical
        operations or those requiring
        sophisticated&nbsp;<GlossaryLink slug="erp">ERP</GlossaryLink>&nbsp;integrations. These organizations
        might need more complex solutions with broader capabilities beyond what Quaderno offers. Similarly,
        businesses that focus primarily on physical retail might find Quaderno&#39;s digital-first approach less
        applicable to their needs.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in South Florida considering Quaderno, the next step is to assess specific tax
        compliance needs and determine how Quaderno&#39;s features align with these requirements. Geek @ Your Spot LLC can assist in this evaluation, providing insights into how Quaderno can be tailored to meet unique
        business needs. This includes configuring the software to integrate with existing systems and ensuring
        data is mapped correctly for accurate compliance tracking.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the decision to implement Quaderno should be based on a clear understanding of current tax
        challenges and the potential efficiency gains from automation. By leveraging Quaderno&#39;s
        capabilities, businesses can reduce the burden of tax compliance, allowing them to focus more on growth
        and less on administrative tasks. For those ready to take the next step, consulting with Geek @ Your Spot LLC can provide the guidance needed to implement Quaderno effectively.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-accounting-complex-changing-laws-quaderno-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Where do you sell: globally, the USA, or Florida? Which counties or cities do you sell in?</li>
        <li>Do you sell anything that might be taxed differently, such as software or services?</li>
        <li>Who handles your sales tax filing today?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Whether Quaderno’s multi-jurisdiction automation is worth it depends on an assessment of your actual footprint, and our <Link id={`tools-accounting-tax-compliance-regulations-ai-tax-law-quaderno-xlink-pillar${idSuffix}`} href="/use-cases/accounting/tax-compliance-regulations/ai-tax-law" className="text-[#C83803] hover:underline">AI Tax Law</Link> guide lays that out: a review of your transaction volume, the number of jurisdictions you sell into and the complexity of your filings, then a decision on how much of the process to automate before any tool is configured. The guide is also where Quaderno is placed in the stack, as the partner for international VAT and GST and compliant invoices in multiple languages and currencies, while TaxCloud handles domestic checkout calculations. If your sales stop at the Florida county line, the guide’s own test says a system like this is premature.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-benefits-from-quaderno-and-what-s-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Benefits from Quaderno and What&#39;s Next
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
              <h2 id="who-benefits-from-quaderno-and-what-s-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Benefits from Quaderno and What&#39;s Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
