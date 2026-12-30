import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGlobe,
  faShieldHalved,
  faFileInvoiceDollar,
  faRoute,
  faChartPie,
  faPlug,
} from "@fortawesome/free-solid-svg-icons";

export default function ToolsSection() {
  const points = [
    { icon: faGlobe, color: "text-white", label: "Global Payments Automation" },
    { icon: faShieldHalved, color: "text-[#0B162A]", label: "Tax & Regulatory Compliance" },
    { icon: faFileInvoiceDollar, color: "text-white", label: "AI Invoice Capture & Matching" },
    { icon: faRoute, color: "text-[#0B162A]", label: "Custom Approval Workflows" },
    { icon: faChartPie, color: "text-white", label: "Real-Time Spend Analytics" },
    { icon: faPlug, color: "text-[#0B162A]", label: "ERP & API Integrations" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">In the evolving landscape of automated accounts payable (AP) processes, selecting the right AI tools is crucial to
        achieving optimal efficiency and accuracy. Geek @ Your Spot LLC specializes in guiding organizations through the
        selection and implementation of these tools, ensuring a tailored fit for each client&#39;s specific needs. Below, we
        explore several leading AI-powered platforms that have transformed how businesses manage their accounts payable
        functions.</p>
      <h3 id={`tipalti${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        <Link id={`use-cases-accounting-accounts-payable-tools-tipalti${idSuffix}`} href="/tools/accounting/accounts-payable/ai-payment-execution/tipalti" className="text-white hover:text-[#0B162A] hover:underline">Tipalti</Link>
      </h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Tipalti is a comprehensive payables automation solution that streamlines the end-to-end AP process. It offers
        capabilities such as global payments automation, supplier management, and compliance with tax and regulatory
        requirements.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Global payments automation for over 190 countries and 120 currencies.</li>
        <li>Supplier management that includes onboarding, communication, and self-service.</li>
        <li>Built-in compliance features for tax and regulation adherence.</li>
        <li>Advanced reporting and analytics for financial oversight.</li>
      </ul>
      <h4 id={`how-an-ai-implementer-helps-with-tipalti${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        How an AI implementer helps with Tipalti</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Geek @ Your Spot LLC accelerates deployment with Tipalti by leveraging its pre-built integration capabilities,
        enabling swift and seamless connectivity with existing ERP systems. They assist in designing an effective data model
        by mapping key supplier data and transaction flows, ensuring proper categorization and tracking. Workflow
        configuration involves setting up automated approval chains and payment scheduling rules tailored to the
        organization&#39;s operational needs. If custom development is required, Geek @ Your Spot LLC can extend Tipalti&#39;s
        functionality through its open API, allowing for bespoke integrations that enhance the tool&#39;s core capabilities.
        These efforts lead to faster realization of benefits, reduced error rates, and robust compliance management.</p>
      <h3 id={`basware${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Basware</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Basware provides a cloud-based platform for automating invoice processing and procurement, renowned for its
        scalability and advanced data analytics. It supports organizations in improving cash flow visibility and supplier
        relationships.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>AI-enhanced invoice processing with automated matching and validation.</li>
        <li>Comprehensive analytics for spend management and financial insight.</li>
        <li>Robust integration capabilities with various financial systems.</li>
        <li>Supplier collaboration tools for improved communication.</li>
      </ul>
      <h4 id={`how-an-ai-implementer-helps-with-basware${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">How an AI implementer helps with Basware</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">With Basware, Geek @ Your Spot LLC speeds up deployment using its cloud-based architecture, allowing for quick
        configuration and scaling. They ensure effective data model design by structuring spend categories and supplier data
        for optimal reporting. Workflow configuration is customized to automate matching and validation processes, aligning
        with the organization&#39;s compliance and operational standards. While Basware offers extensive built-in
        functionality, Geek @ Your Spot LLC can further enhance it through API-driven custom integrations, facilitating unique
        business requirements and driving improved process efficiencies and savings.</p>
      <h3 id={`medius${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        <Link id={`use-cases-accounting-accounts-payable-tools-medius${idSuffix}`} href="/tools/accounting/accounts-payable/ai-fraud-duplicate-payment-controls/medius" className="text-white hover:text-[#0B162A] hover:underline">Medius</Link></h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Medius offers AI-driven accounts payable automation with a focus on invoice management and processing. It provides
        an intuitive platform that simplifies&nbsp;<Link id={`use-cases-accounting-accounts-payable-tools-data-entry${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-data-entry-processing" className="text-[#0B162A] hover:underline">invoice capture</Link>, processing, and approval workflows.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Automated invoice capture using AI-powered data extraction.</li>
        <li>Streamlined approval workflows with customizable routing rules.</li>
        <li>Real-time analytics and reporting for enhanced visibility.</li>
        <li>Seamless integration with major ERP systems.</li>
      </ul>
      <h4 id={`how-an-ai-implementer-helps-with-medius${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">How an AI implementer helps with Medius</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">An AI implementer like Geek @ Your Spot LLC can expedite Medius deployment by utilizing its ERP connectors and
        pre-configured templates, minimizing disruption during rollout. They ensure that the data model design accurately
        reflects the client&#39;s invoice processing requirements, optimizing data flow and reporting. Workflow
        configuration is tailored to align with existing business processes, including setting up specific approval
        hierarchies and exception handling. For custom code needs, Geek @ Your Spot LLC can leverage Medius&#39;s API to
        integrate additional functionalities, such as bespoke validation rules or third-party service integrations,
        ultimately achieving greater operational efficiency and enhanced user adoption.</p>
      <h3 id={`rillion${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Rillion</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Rillion is a user-friendly AP automation platform that emphasizes fast implementation and ease of use. It automates
        invoice processing, approval workflows, and integrates seamlessly with existing financial systems.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Automates invoice capture and approval workflows.</li>
        <li>User-friendly interface with intuitive navigation.</li>
        <li>Integrates with popular ERPs for streamlined operations.</li>
        <li>Real-time data access for improved financial decision-making.</li>
      </ul>
      <h4 id={`how-an-ai-implementer-helps-with-rillion${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">How an AI implementer helps with Rillion</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">Geek @ Your Spot LLC facilitates accelerated Rillion deployment through its rapid setup capabilities and
        straightforward integration options. They focus on precise data model design, ensuring accurate mapping of invoice
        data and approval hierarchies. Workflow configuration is tailored to the client&#39;s specific process requirements,
        allowing for efficient approval routing and exception handling. While Rillion is primarily configuration-based, Geek @ Your Spot LLC can assist with any necessary custom API integrations, enabling additional automation features that
        enhance the platform&#39;s utility and ensure a smooth transition to automated processes.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5"></div>
            <div className="col-span-7">
              <h2 id="top-ai-tools-for-accounts-payable-automation" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Top AI Tools for Accounts Payable Automation</h2>
            </div>
            <div className="col-span-12">
              {body()}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-[#BF5934] text-white py-5 hidden lg:block">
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
              <h2 id="top-ai-tools-for-accounts-payable-automation-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Top AI Tools for Accounts Payable Automation</h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
