import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faSitemap, faGears, faCode, faClipboardCheck } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function ImplementationSection() {
  const points = [
    { icon: faRocket, color: "text-[#C83803]", label: "Accelerated Deployment" },
    { icon: faSitemap, color: "text-white", label: "Data Model Design" },
    { icon: faGears, color: "text-[#C83803]", label: "Alert Workflows" },
    { icon: faCode, color: "text-white", label: "API Customization" },
    { icon: faClipboardCheck, color: "text-[#C83803]", label: "Configuration-First" },
  ];

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5">
            <div className="col-span-5"></div>
            <div className="col-span-7">
              <h2 className="text-white text-right text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Implementation Considerations</h2>
            </div>
            <div className="col-span-12">
              <p className="text-base text-white shadow-text pt-3">Successfully implementing Monte Carlo requires careful planning and consideration of several factors unique to the
                platform. Here’s how Geek @ Your Spot LLC can help bridge the gap for your business in terms of accelerated deployment,
                data model design, <GlossaryLink slug="marketing-automation" className="text-[#0B162A] hover:underline">workflow</GlossaryLink> configuration, and custom code development.</p>
              <ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3">
                <li>Accelerated Deployment: Monte Carlo offers pre-built connectors and templated setups that significantly
                  shorten the deployment timeline. By leveraging these resources, businesses can quickly integrate Monte Carlo
                  into their existing systems, reducing the time to go-live and allowing for faster realization of benefits.</li>
                <li>Data Model Design: An effective data model is crucial for maximizing Monte Carlo’s capabilities. This
                  involves mapping out data flows and ensuring that data is structured in a way that supports observability.
                  Geek @ Your Spot LLC can assist in designing a data model that aligns with your business goals and optimizes ad
                  spend.</li>
                <li>Workflow/Process Configuration: Monte Carlo requires configuration of workflows to automate data monitoring
                  and anomaly detection. Setting up approval chains and routing rules ensures that the right stakeholders are
                  alerted to data issues, enabling timely interventions. Our team can guide you through configuring these
                  workflows to suit your organizational needs.</li>
                <li>Custom Code/Development: While Monte Carlo is largely a configuration-driven platform, it does offer some
                  customization options through its <GlossaryLink slug="api" className="text-[#0B162A] hover:underline">API</GlossaryLink>. This allows businesses to tailor the platform to specific needs, such
                  as integrating with bespoke systems or creating custom alerts.</li>
              </ul>
              <p className="text-base text-white shadow-text pt-3">By addressing these considerations, businesses can ensure a smooth and effective implementation of Monte Carlo,
                paving the way for improved ad spend optimization. Unlike some tools that require extensive custom development,
                Monte Carlo’s configuration-first approach can be more accessible and cost-effective for teams looking to enhance
                their data observability.</p>
            </div>
          </div>
        </div >
      </section >
      <section className="min-h-screen bg-[#025E73] text-white hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5 place-items-center">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Implementation Considerations</h2>
              <p className="text-base text-white shadow-text pt-3">Successfully implementing Monte Carlo requires careful planning and consideration of several factors unique to the
                platform. Here’s how Geek @ Your Spot LLC can help bridge the gap for your business in terms of accelerated deployment,
                data model design, <GlossaryLink slug="marketing-automation" className="text-[#0B162A] hover:underline">workflow</GlossaryLink> configuration, and custom code development.</p>
              <ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3">
                <li>Accelerated Deployment: Monte Carlo offers pre-built connectors and templated setups that significantly
                  shorten the deployment timeline. By leveraging these resources, businesses can quickly integrate Monte Carlo
                  into their existing systems, reducing the time to go-live and allowing for faster realization of benefits.</li>
                <li>Data Model Design: An effective data model is crucial for maximizing Monte Carlo’s capabilities. This
                  involves mapping out data flows and ensuring that data is structured in a way that supports observability.
                  Geek @ Your Spot LLC can assist in designing a data model that aligns with your business goals and optimizes ad
                  spend.</li>
                <li>Workflow/Process Configuration: Monte Carlo requires configuration of workflows to automate data monitoring
                  and anomaly detection. Setting up approval chains and routing rules ensures that the right stakeholders are
                  alerted to data issues, enabling timely interventions. Our team can guide you through configuring these
                  workflows to suit your organizational needs.</li>
                <li>Custom Code/Development: While Monte Carlo is largely a configuration-driven platform, it does offer some
                  customization options through its <GlossaryLink slug="api" className="text-[#0B162A] hover:underline">API</GlossaryLink>. This allows businesses to tailor the platform to specific needs, such
                  as integrating with bespoke systems or creating custom alerts.</li>
              </ul>
              <p className="text-base text-white shadow-text pt-3">By addressing these considerations, businesses can ensure a smooth and effective implementation of Monte Carlo,
                paving the way for improved ad spend optimization. Unlike some tools that require extensive custom development,
                Monte Carlo’s configuration-first approach can be more accessible and cost-effective for teams looking to enhance
                their data observability.</p>
            </div>
          </div>
        </div >
      </section >
    </>
  );
}
