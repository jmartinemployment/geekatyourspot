import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faSitemap, faGears, faCode, faClipboardCheck } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function ImplementationSection() {
  const points = [
    { icon: faRocket, color: "text-[#C83803]", label: "Accelerated Deployment" },
    { icon: faSitemap, color: "text-white", label: "Content Data Model" },
    { icon: faGears, color: "text-[#C83803]", label: "Workflow Routing" },
    { icon: faCode, color: "text-white", label: "API Extensibility" },
    { icon: faClipboardCheck, color: "text-[#C83803]", label: "Guided Setup" },
  ];
  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4">
            <div className="col-span-5"></div>
            <div className="col-span-7">
              <h2 className="text-white text-right text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Implementation Considerations</h2>
                </div>
            <div className="col-span-12">
              <p className="text-base text-white shadow-text pt-3">Implementing ContentStudio effectively requires careful planning and consideration of several factors specific to the platform. Here are key aspects to focus on during deployment:</p><p className="text-base text-white shadow-text pt-3">1. Accelerated Deployment: ContentStudio offers pre-built connectors and templated setups that speed up the deployment process. Businesses can quickly integrate their existing content management systems and social media platforms, reducing the time to go-live and minimizing disruptions.</p><p className="text-base text-white shadow-text pt-3">2. Data Model Design: Designing a data model that aligns with ContentStudio's capabilities is crucial. Consider how different content types will be transformed and mapped within the platform. This involves planning how content will be tagged, categorized, and stored to facilitate efficient repurposing and retrieval.</p><p className="text-base text-white shadow-text pt-3">3. Workflow and Process Configuration: ContentStudio allows for detailed configuration of workflows, including approval chains and content routing. Establishing clear processes for content transformation and distribution ensures that the right content reaches the right audience at the right time. Automation rules can be set up to streamline these processes, further enhancing efficiency.</p><p className="text-base text-white shadow-text pt-3">4. Custom Code and Development: While ContentStudio is primarily a configuration-based platform, it does offer <GlossaryLink slug="api" className="text-[#0B162A] hover:underline">APIs</GlossaryLink> for more advanced customizations. Businesses with specific needs can leverage these APIs to extend the platform's functionality, integrating it more deeply with bespoke systems or workflows.</p><p className="text-base text-white shadow-text pt-3">By addressing these considerations, businesses can ensure a smooth and effective implementation of ContentStudio. Geek @ Your Spot LLC, a consultancy specializing in AI implementation, can assist in bridging any gaps during this process, offering expertise in accelerated deployment, data model design, workflow configuration, and custom development. Their consultative approach helps businesses tailor ContentStudio to their unique needs, maximizing the platform's potential.</p>
            </div>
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Implementation Considerations</h2>
              <p className="text-base text-white shadow-text pt-3">Implementing ContentStudio effectively requires careful planning and consideration of several factors specific to the platform. Here are key aspects to focus on during deployment:</p><p className="text-base text-white shadow-text pt-3">1. Accelerated Deployment: ContentStudio offers pre-built connectors and templated setups that speed up the deployment process. Businesses can quickly integrate their existing content management systems and social media platforms, reducing the time to go-live and minimizing disruptions.</p><p className="text-base text-white shadow-text pt-3">2. Data Model Design: Designing a data model that aligns with ContentStudio's capabilities is crucial. Consider how different content types will be transformed and mapped within the platform. This involves planning how content will be tagged, categorized, and stored to facilitate efficient repurposing and retrieval.</p><p className="text-base text-white shadow-text pt-3">3. Workflow and Process Configuration: ContentStudio allows for detailed configuration of workflows, including approval chains and content routing. Establishing clear processes for content transformation and distribution ensures that the right content reaches the right audience at the right time. Automation rules can be set up to streamline these processes, further enhancing efficiency.</p><p className="text-base text-white shadow-text pt-3">4. Custom Code and Development: While ContentStudio is primarily a configuration-based platform, it does offer <GlossaryLink slug="api" className="text-[#0B162A] hover:underline">APIs</GlossaryLink> for more advanced customizations. Businesses with specific needs can leverage these APIs to extend the platform's functionality, integrating it more deeply with bespoke systems or workflows.</p><p className="text-base text-white shadow-text pt-3">By addressing these considerations, businesses can ensure a smooth and effective implementation of ContentStudio. Geek @ Your Spot LLC, a consultancy specializing in AI implementation, can assist in bridging any gaps during this process, offering expertise in accelerated deployment, data model design, workflow configuration, and custom development. Their consultative approach helps businesses tailor ContentStudio to their unique needs, maximizing the platform's potential.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
