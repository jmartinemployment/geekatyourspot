import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles, faCalendarCheck, faPlug, faMagnifyingGlass, faChartLine } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function KeyCapabilitiesSection() {
  const points = [
    { icon: faWandMagicSparkles, color: "text-[#C83803]", label: "AI Format Conversion" },
    { icon: faCalendarCheck, color: "text-white", label: "Automated Scheduling" },
    { icon: faPlug, color: "text-[#C83803]", label: "Platform Integrations" },
    { icon: faMagnifyingGlass, color: "text-white", label: "Content Discovery" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Performance Analytics" },
  ];
  return (
    <section className="min-h-screen bg-[#024059] text-white py-5">
      <div className="container">
        <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
          <div className="col-span-7">
            <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="key-capabilities">Key Capabilities</h2>
            <p className="pt-3 text-base font-normal text-white shadow-text">ContentStudio offers a range of features designed to enhance the <GlossaryLink slug="content-repurposing">content repurposing</GlossaryLink> process, making it a powerful tool for businesses aiming to extend their content's lifecycle. Here are some of its key capabilities:</p>
            <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
              <li><GlossaryLink slug="machine-learning">AI-Powered</GlossaryLink> Content Transformation: ContentStudio uses AI algorithms to transform existing content into various formats. This includes turning blog posts into social media snippets, creating visual content from text, and more. This capability ensures that your content can reach different audience segments effectively.</li>
              <li>Content Scheduling and Automation: The platform allows users to schedule and automate the distribution of content across multiple channels. This feature reduces manual workload and ensures consistent posting, which is crucial for maintaining <GlossaryLink slug="engagement-rate">audience engagement</GlossaryLink>.</li>
              <li>Integration with Popular Platforms: ContentStudio integrates seamlessly with major social media networks and content management systems. This integration facilitates the easy sharing and management of repurposed content, enhancing workflow efficiency.</li>
              <li>Content Curation and Discovery: Besides repurposing, ContentStudio offers tools for content curation and discovery, enabling users to find trending topics and relevant content ideas that can be adapted and repurposed to fit their audience's interests.</li>
              <li>Analytics and Insights: The platform provides analytics tools to track the performance of repurposed content. These insights help businesses understand which formats and channels are most effective, allowing for <GlossaryLink slug="analytics">data-driven</GlossaryLink> decisions in future content strategies.</li>
            </ul>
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
  );
}
