import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faDatabase, faGears, faPlug, faUserCheck } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function ImplementationSection() {
  const points = [
    { icon: faRocket, color: "text-[#C83803]", label: "Guided Setup" },
    { icon: faDatabase, color: "text-white", label: "Custom Field Mapping" },
    { icon: faGears, color: "text-[#C83803]", label: "Automated Lead Routing" },
    { icon: faPlug, color: "text-white", label: "API Extensibility" },
    { icon: faUserCheck, color: "text-[#C83803]", label: "Rep Enablement" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">Implementing Pipedrive for AI-powered lead scoring involves several key considerations to ensure a smooth transition and effective use of the platform&apos;s capabilities. By focusing on accelerated deployment, data model design, workflow configuration, and custom development, businesses can optimize sales processes and enhance lead management efficiency.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`accelerated-deployment${idSuffix}`}>Accelerated Deployment</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Pipedrive is designed to be user-friendly, which helps speed up deployment with an intuitive interface and guided setup. Templates and predefined settings streamline initial configuration, so small businesses see less downtime and a quicker path to AI-powered scoring. Geek @ Your Spot LLC can accelerate this further by handling import, pipeline setup, and rep training.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`data-model-design${idSuffix}`}>Data Model Design</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">When designing your data model, map how lead data will be structured and utilized across flexible custom fields tailored to effective scoring. Consider which points most indicate high potential, such as engagement levels, past interactions, or firmographics, so the AI has the necessary inputs to score accurately and consistently.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`workflow-configuration${idSuffix}`}>Workflow and Process Configuration</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Configuring workflows is essential for automating lead management, including routing rules that prioritize high-scoring leads and assign them to the right owners. Pipedrive&apos;s automation for approval chains and notifications ensures no valuable lead slips through the cracks; Geek @ Your Spot LLC can configure these routes to match your sales motion.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`custom-development${idSuffix}`}>Custom Code and Development</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">For unique requirements, Pipedrive offers an <GlossaryLink slug="api" className="text-[#0B162A] hover:underline">API</GlossaryLink> for custom development and integration with other systems. While built-in configuration covers most small business needs, custom code can extend capabilities for bespoke workflows. Geek @ Your Spot LLC can assess whether configuration alone suffices or a lightweight integration is warranted.</p>
    </>
  );
  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="implementation-considerations">Implementation Considerations</h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="implementation-considerations-lg">Implementation Considerations</h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
