import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxesStacked,
  faBullhorn,
  faCodeBranch,
  faPiggyBank,
} from "@fortawesome/free-solid-svg-icons";

export default function WhenToUseSection() {
  const points = [
    { icon: faBoxesStacked, color: "text-white", label: "A high volume of content" },
    { icon: faPiggyBank, color: "text-[#0B162A]", label: "Limited staff or budget" },
    { icon: faBullhorn, color: "text-white", label: "Consistent messaging on every channel" },
    { icon: faCodeBranch, color: "text-[#0B162A]", label: "Complex content workflows" },
  ];


  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5">
            <div className="col-span-7">
              <h2 className="text-white text-left text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When to Use</h2>
            </div>
            <div className="col-span-5"></div>
            <div className="col-span-12">
              <p className="text-base text-white shadow-text pt-3">Zapier is an ideal solution for businesses looking to maximize the lifespan of their content through AI content repurposing. Here are scenarios where Zapier proves particularly beneficial:</p><ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3"><li>High Volume of Content: Businesses that produce a large amount of content can benefit from Zapier's automation capabilities to efficiently manage and distribute content across multiple platforms.</li><li>Limited Resources: For small businesses with limited staff or budget, Zapier provides a cost-effective way to automate repetitive tasks, freeing up resources for more strategic activities.</li><li>Need for Consistency: Ensuring consistent messaging across channels is crucial for brand integrity. Zapier automates the distribution of content, reducing the risk of errors and inconsistencies.</li><li>Complex Workflows: Businesses with complex content workflows can use Zapier to streamline processes, ensuring that content is repurposed and distributed according to predefined rules and objectives.</li></ul><p className="text-base text-white shadow-text pt-3">In summary, Zapier is a versatile tool that supports AI content repurposing by automating the transformation and distribution of content. It is particularly useful for businesses aiming to extend the reach and impact of their content without the need for constant new production. By integrating with tools like Jasper AI and Copy.ai, Zapier ensures that content remains relevant and engaging across all platforms.</p>
            </div>
          </div>
        </div >
      </section >
      <section className="min-h-screen bg-[#8C4E2A] text-white hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When to Use</h2>
              <p className="text-base text-white shadow-text pt-3">Zapier is an ideal solution for businesses looking to maximize the lifespan of their content through AI content repurposing. Here are scenarios where Zapier proves particularly beneficial:</p><ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3"><li>High Volume of Content: Businesses that produce a large amount of content can benefit from Zapier's automation capabilities to efficiently manage and distribute content across multiple platforms.</li><li>Limited Resources: For small businesses with limited staff or budget, Zapier provides a cost-effective way to automate repetitive tasks, freeing up resources for more strategic activities.</li><li>Need for Consistency: Ensuring consistent messaging across channels is crucial for brand integrity. Zapier automates the distribution of content, reducing the risk of errors and inconsistencies.</li><li>Complex Workflows: Businesses with complex content workflows can use Zapier to streamline processes, ensuring that content is repurposed and distributed according to predefined rules and objectives.</li></ul><p className="text-base text-white shadow-text pt-3">In summary, Zapier is a versatile tool that supports AI content repurposing by automating the transformation and distribution of content. It is particularly useful for businesses aiming to extend the reach and impact of their content without the need for constant new production. By integrating with tools like Jasper AI and Copy.ai, Zapier ensures that content remains relevant and engaging across all platforms.</p>
            </div>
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
          </div>
        </div >
      </section >
    </>
  );
}
