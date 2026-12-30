import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalculator,
  faGlobe,
  faBuilding,
  faServer,
  faPlug,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function ToolsSection() {
  const points = [
    { icon: faCalculator, color: "text-white", label: "Avalara Tax Filing" },
    { icon: faGlobe, color: "text-[#0B162A]", label: "Global ONESOURCE" },
    { icon: faBuilding, color: "text-white", label: "Vertex Enterprise Tax" },
    { icon: faServer, color: "text-[#0B162A]", label: "SAP Tax Compliance" },
    { icon: faPlug, color: "text-white", label: "ERP & API Connectors" },
    { icon: faClipboardCheck, color: "text-[#0B162A]", label: "Automated Workflows" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        As organizations strive to navigate the complex landscape of regulatory compliance, integrating AI
        solutions has become an essential strategy. AI technologies offer the ability to automate and enhance
        compliance processes, reducing the risk of human error and ensuring adherence to evolving regulations.
        Geek @ Your Spot LLC specializes in implementing AI-driven compliance solutions that are tailored to meet
        the specific needs of B2B organizations, providing a strategic advantage in managing regulatory
        requirements effectively.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Avalara
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        Avalara is a leading platform that
        simplifies&nbsp;tax
        compliance&nbsp;for businesses by automating various tax-related tasks. It provides
        comprehensive tools that ensure accurate tax calculations and filing processes, which are crucial for
        businesses operating across multiple jurisdictions.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Automates sales tax calculation and filing.</li>
        <li>Provides real-time tax rate updates.</li>
        <li>Integrates with major&nbsp;<GlossaryLink slug="erp" className="text-[#0B162A] hover:underline">ERP</GlossaryLink>&nbsp;and e-commerce systems.</li>
        <li>Offers compliance document management.</li>
      </ul>
      <h4 className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        How an AI implementer helps with Avalara
      </h4>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC accelerates Avalara deployment by utilizing pre-built integration connectors that
        seamlessly link Avalara with existing enterprise systems, significantly reducing go-live time. Our
        consultants expertly design data models to map Avalara’s tax categories to a client’s specific
        chart-of-accounts, ensuring precise financial reporting. We configure Avalara’s workflow to automate tax
        return approvals and submissions, minimizing manual intervention. For clients with unique requirements,
        our team develops <GlossaryLink slug="custom-script" className="text-[#0B162A] hover:underline">custom scripts</GlossaryLink>{" "}
        and&nbsp;<GlossaryLink slug="api" className="text-[#0B162A] hover:underline">API</GlossaryLink>&nbsp;integrations,
        enabling Avalara to handle complex tax scenarios efficiently. This approach not only ensures compliance
        but also streamlines operations, reducing the risk of penalties and audits.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Thomson Reuters ONESOURCE
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        Thomson Reuters ONESOURCE is a comprehensive tax automation platform that assists businesses in managing
        global tax obligations. It enables companies to streamline tax processes, ensuring compliance with
        international standards and regulatory changes.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Supports global tax compliance and reporting.</li>
        <li>Automates data collection and tax calculations.</li>
        <li>Integrates with financial and&nbsp;ERP&nbsp;systems.</li>
        <li>Provides detailed audit trails and reporting.</li>
      </ul>
      <h4 className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        How an AI implementer helps with Thomson Reuters ONESOURCE
      </h4>
      <p className="text-base text-white shadow-text pt-3">
        With ONESOURCE, Geek @ Your Spot LLC expedites deployment through a phased rollout plan, ensuring smooth
        integration with existing financial systems. We customize the data model to align with international tax
        codes, reducing discrepancies and ensuring accurate compliance. By configuring ONESOURCE&#39;s workflow,
        we automate the generation and approval of tax reports, facilitating timely submissions. Our experts
        extend ONESOURCE’s capabilities by developing custom connectors and validation scripts, addressing
        specific client needs. This results in a streamlined tax process with fewer errors, facilitating global
        compliance with confidence.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Vertex
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        Vertex is a powerful platform designed to automate and manage tax processes for large enterprises. It
        offers solutions that help businesses achieve accurate tax calculations and compliance across different
        jurisdictions.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Automates transaction tax calculations.</li>
        <li>Provides jurisdiction-specific tax rules.</li>
        <li>Integrates seamlessly with&nbsp;ERP&nbsp;systems.</li>
        <li>Supports tax data analysis and reporting.</li>
      </ul>
      <h4 className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        How an AI implementer helps with Vertex
      </h4>
      <p className="text-base text-white shadow-text pt-3">
        At Geek @ Your Spot LLC, we enhance Vertex deployment using templated setups that cater to diverse industry
        needs, ensuring a swift launch. We design detailed data models that accurately reflect
        jurisdiction-specific tax rules, mitigating compliance risks. Our team configures Vertex workflows to
        automate tax return processing and reconciliation, reducing manual errors. For advanced customization,
        we leverage
        Vertex&#39;s&nbsp;API&nbsp;to
        integrate with other enterprise systems, tailoring solutions to meet unique client requirements. This
        comprehensive approach leads to efficient tax processes and enhanced regulatory compliance.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        SAP Tax Compliance
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        SAP Tax Compliance is a robust solution integrated within the SAP ecosystem, designed to streamline tax
        compliance and reporting. It provides organizations with the tools to manage tax operations efficiently,
        ensuring compliance with legal and regulatory standards.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Automates tax compliance processes within SAP.</li>
        <li>Offers real-time tax data validation.</li>
        <li>Ensures integration with SAP financial modules.</li>
        <li>Facilitates comprehensive reporting and audit trails.</li>
      </ul>
      <h4 className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        How an AI implementer helps with SAP Tax Compliance
      </h4>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC accelerates the integration of SAP Tax Compliance through a structured deployment
        strategy that leverages existing SAP infrastructure. We meticulously design data models that ensure
        seamless tax data validation and integration with SAP’s core financial modules. Our team configures
        compliance workflows to automate tax audits and reporting processes, enhancing operational efficiency.
        When customization is needed, we develop ABAP extensions to address specific compliance challenges,
        ensuring robust and adaptable solutions. This results in reduced compliance costs and increased
        operational efficiency for businesses.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="integrating-ai-solutions-for-regulatory-compliance" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Integrating AI Solutions for Regulatory Compliance
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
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
              <h2 id="integrating-ai-solutions-for-regulatory-compliance-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Integrating AI Solutions for Regulatory Compliance
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
