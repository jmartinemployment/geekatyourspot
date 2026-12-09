import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowTrendUp,
  faBolt,
  faHandPointer,
  faPlug,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";

export default function KeyCapabilitiesSection() {
  const points = [
    { icon: faPlug, color: "text-[#C83803]", label: "Over 3,000 app integrations" },
    { icon: faBolt, color: "text-white", label: "Automated workflows called Zaps" },
    { icon: faSliders, color: "text-[#BF5934]", label: "Custom triggers and actions" },
    { icon: faArrowTrendUp, color: "text-[#C83803]", label: "Scales with your content volume" },
    { icon: faHandPointer, color: "text-white", label: "No coding required" },
  ];

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5">
            <div className="col-span-7">
              <h2 className="text-white text-left text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Key Capabilities</h2>
            </div>
            <div className="col-span-5"></div>
            <div className="col-span-12">
              <p className="text-base text-white shadow-text pt-3">Zapier excels in automating workflows by connecting disparate apps and services, making it a versatile tool for content repurposing. Its key capabilities include:</p><ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3"><li>App Integration: Zapier integrates with over 3,000 apps, including popular content creation and management tools like Jasper AI, Copy.ai, and ContentStudio. This extensive integration capability allows businesses to automate the flow of content between different platforms, ensuring that repurposed content reaches its intended audience effectively.</li><li>Automated Workflows: Zapier's automation engine enables users to set up workflows, known as "Zaps," which trigger actions across connected apps. For instance, a Zap could automatically post a newly repurposed article from ContentStudio to various social media platforms, saving time and reducing manual errors.</li><li>Customizable Triggers and Actions: Users can define specific triggers and actions to tailor workflows to their unique needs. This flexibility allows for precise control over how and when content is repurposed and distributed, ensuring that each piece of content is used to its full potential.</li><li>Scalability: Zapier's infrastructure supports automation at scale, making it suitable for businesses of all sizes. Whether you're a small business or a large enterprise, Zapier can handle the volume and complexity of your content repurposing needs.</li><li>Ease of Use: With a user-friendly interface and no coding required, Zapier makes it easy for anyone to set up and manage automated workflows. This accessibility ensures that businesses can quickly implement automation without the need for extensive technical expertise.</li></ul><p className="text-base text-white shadow-text pt-3">These capabilities make Zapier an essential tool for businesses looking to optimize their content strategy. By automating the distribution and repurposing of content, Zapier helps businesses save time, reduce costs, and increase engagement.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#024059] text-white hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center py-5">
            <div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Key Capabilities</h2>
              <p className="text-base text-white shadow-text pt-3">Zapier excels in automating workflows by connecting disparate apps and services, making it a versatile tool for content repurposing. Its key capabilities include:</p><ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3"><li>App Integration: Zapier integrates with over 3,000 apps, including popular content creation and management tools like Jasper AI, Copy.ai, and ContentStudio. This extensive integration capability allows businesses to automate the flow of content between different platforms, ensuring that repurposed content reaches its intended audience effectively.</li><li>Automated Workflows: Zapier's automation engine enables users to set up workflows, known as "Zaps," which trigger actions across connected apps. For instance, a Zap could automatically post a newly repurposed article from ContentStudio to various social media platforms, saving time and reducing manual errors.</li><li>Customizable Triggers and Actions: Users can define specific triggers and actions to tailor workflows to their unique needs. This flexibility allows for precise control over how and when content is repurposed and distributed, ensuring that each piece of content is used to its full potential.</li><li>Scalability: Zapier's infrastructure supports automation at scale, making it suitable for businesses of all sizes. Whether you're a small business or a large enterprise, Zapier can handle the volume and complexity of your content repurposing needs.</li><li>Ease of Use: With a user-friendly interface and no coding required, Zapier makes it easy for anyone to set up and manage automated workflows. This accessibility ensures that businesses can quickly implement automation without the need for extensive technical expertise.</li></ul><p className="text-base text-white shadow-text pt-3">These capabilities make Zapier an essential tool for businesses looking to optimize their content strategy. By automating the distribution and repurposing of content, Zapier helps businesses save time, reduce costs, and increase engagement.</p>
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
        </div>
      </section>
    </>
  );
}
