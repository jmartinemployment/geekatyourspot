import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faSackDollar,
  faShieldHalved,
  faDatabase,
  faPlug,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

export default function BenefitsSection() {
  const points = [
    { icon: faGauge, color: "text-white", label: "Increased Efficiency" },
    { icon: faSackDollar, color: "text-[#0B162A]", label: "Cost Savings" },
    { icon: faShieldHalved, color: "text-white", label: "Risk Management" },
    { icon: faDatabase, color: "text-[#0B162A]", label: "Data Management" },
    { icon: faPlug, color: "text-white", label: "Workflow Integration" },
    { icon: faUsers, color: "text-[#0B162A]", label: "Change Management" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        For many organizations, automating&nbsp;tax
        compliance&nbsp;is not merely a convenience but a strategic imperative. By leveraging
        technology, companies can significantly enhance their compliance processes, reduce the risk of errors,
        and improve overall operational efficiency. As an AI implementation consultancy, Geek @ Your Spot LLC
        specializes in helping businesses unlock these benefits by tailoring automated solutions that align with
        their specific needs.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li><strong>Increased Efficiency and Accuracy</strong></li>
        <li><strong>Cost Savings</strong></li>
        <li><strong>Enhanced Compliance and Risk Management</strong></li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        These benefits are achieved through a combination of advanced data processing, seamless integration with
        existing systems, and the application of AI-driven insights. Let&#39;s explore each of these advantages
        in more detail.</p>
      <p className="text-base text-white shadow-text pt-3">
        Increased Efficiency and Accuracy: Automated tax compliance systems streamline the entire process from
        data collection to filing. By automating repetitive and time-consuming tasks, organizations can
        significantly reduce the administrative burden on their finance teams. This not only frees up resources
        for more strategic activities but also minimizes the risk of human error. A hypothetical mid-sized
        manufacturer could see a 40% drop in processing time, allowing them to reallocate resources to other
        critical areas of their business.</p>
      <p className="text-base text-white shadow-text pt-3">
        Cost Savings: Implementing automated tax compliance solutions can lead to substantial cost reductions.
        By reducing the need for manual oversight and minimizing errors, organizations can lower their overall
        compliance costs. Additionally, automation allows for better resource allocation, enabling businesses to
        invest in growth initiatives rather than spending on rectifying compliance issues. Geek @ Your Spot LLC
        works with clients to identify the most cost-effective automation strategies, ensuring a strong return
        on investment.</p>
      <p className="text-base text-white shadow-text pt-3">
        Enhanced Compliance and Risk Management: Automation enhances a company&#39;s ability to stay compliant
        with ever-changing tax regulations. With automated systems, businesses can quickly adapt to new rules
        and ensure that all filings are accurate and timely. Geek @ Your Spot LLC assists clients in configuring
        these systems to automatically update with the latest&nbsp;<Link id={`use-cases-accounting-tax-compliance-benefits-complex-changing-laws${idSuffix}`} href="/use-cases/accounting/tax-compliance-regulations/ai-tax-law" className="text-[#0B162A] hover:underline">regulatory changes</Link>, thereby maintaining compliance
        and reducing the risk of penalties.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Streamlining Data Management
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        Data management is a critical component of tax compliance, and automation plays a pivotal role in
        optimizing this process. Automated systems can efficiently gather, process, and analyze vast amounts of
        data, ensuring that nothing is overlooked. This is particularly beneficial for organizations that handle
        large volumes of transactions across multiple jurisdictions.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC provides expertise in designing data models that facilitate seamless data integration,
        enabling businesses to consolidate information from various sources. This not only improves data
        accuracy but also enhances decision-making capabilities by providing a comprehensive view of an
        organization&#39;s tax position.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Improving Workflow and Integration
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        An automated tax compliance system is most effective when it is fully integrated with an
        organization&#39;s existing workflows and technology stack. This integration ensures that tax-related
        processes are not isolated but are part of a cohesive operational framework. By working with Geek @ Your Spot LLC, businesses can achieve a seamless integration that enhances workflow efficiency and reduces
        bottlenecks.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC&#39;s consultants provide end-to-end support, from initial system setup to ongoing
        optimization. This includes configuring workflows to align with business processes, ensuring that
        automation complements rather than disrupts existing operations.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Facilitating Change Management
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        Implementing automation in tax compliance is not just a technological shift; it requires a change in
        organizational culture and processes. Effective change management is crucial to realizing the full
        benefits of automation. Geek @ Your Spot LLC assists clients in navigating this transition by providing
        tailored change management strategies that address both technical and human factors.</p>
      <p className="text-base text-white shadow-text pt-3">
        This includes training programs to upskill employees, fostering a culture of innovation, and developing
        clear communication plans to ensure that all stakeholders are aligned with the new automated processes.
        By prioritizing change management, organizations can ensure a smooth transition and maximize the
        benefits of their automated systems.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="benefits-of-automating-tax-compliance" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Benefits of Automating Tax Compliance
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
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
              <h2 id="benefits-of-automating-tax-compliance-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Benefits of Automating Tax Compliance
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
