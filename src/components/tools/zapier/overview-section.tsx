import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPenNib,
  faPlug,
  faRecycle,
  faRobot,
  faShareNodes,
} from "@fortawesome/free-solid-svg-icons";
export default function OverviewToolSection() {
  const points = [
    { icon: faPenNib, color: "text-[#C83803]", label: "A blog post written with Jasper AI" },
    { icon: faShareNodes, color: "text-white", label: "Shared to social media automatically" },
    { icon: faEnvelope, color: "text-[#BF5934]", label: "Sent to email marketing tools" },
    { icon: faPlug, color: "text-[#C83803]", label: "Over 3,000 connected apps" },
    { icon: faRecycle, color: "text-white", label: "Existing content in new formats" },
    { icon: faRobot, color: "text-[#BF5934]", label: "No manual reposting" },
  ];

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4">
            <div className="col-span-5"></div>
            <div className="col-span-7">
              <h2 className="text-white text-right text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Overview</h2>
                </div>
            <div className="col-span-12">
              <p className="text-base text-white shadow-text pt-3">Zapier is a powerful automation tool that connects your favorite apps and services, enabling seamless workflow automation. As businesses seek to maximize the lifespan of their content, Zapier plays a crucial role in AI <GlossaryLink slug="content-repurposing">content repurposing</GlossaryLink>. By integrating with platforms like&nbsp;<Link id="tools-marketing-zapier-overview-jasper-ai" href="/tools/marketing/marketing-automation-platforms/ai-content-generation/jasper" className="text-[#C83803] hover:underline">Jasper AI</Link>&nbsp;and&nbsp;<Link id="tools-marketing-zapier-overview-copy" href="/tools/marketing/marketing-automation-platforms/ai-content-generation/copy" className="text-[#C83803] hover:underline">Copy.ai</Link>, Zapier automates the transformation of content into various formats, ensuring it reaches a broader audience without the need for manual intervention.</p><p className="text-base text-white shadow-text pt-3">In the context of AI&nbsp;<Link id="tools-marketing-zapier-overview-ai-content-repurposing" href="/blog/marketing/marketing-automation-platforms/ai-content-repurposing" className="text-[#C83803] hover:underline">content repurposing</Link>, Zapier enables businesses to automate repetitive tasks, reducing the time and effort required to manage content across multiple platforms. For example, once a blog post is created using Jasper AI, Zapier can automatically distribute it to social media platforms, <GlossaryLink slug="marketing-automation">email marketing</GlossaryLink> tools, or content management systems. This not only saves time but also ensures consistency and accuracy across all channels.</p><p className="text-base text-white shadow-text pt-3">Zapier's ability to connect with over 3,000 apps makes it an indispensable tool for small businesses looking to extend the reach of their content. Unlike traditional methods that require constant production of new material, Zapier leverages existing content, transforming it into new formats and distributing it efficiently. This approach not only reduces costs but also increases engagement by keeping content fresh and relevant.</p><p className="text-base text-white shadow-text pt-3">By using Zapier in conjunction with AI tools like&nbsp;<Link id="tools-marketing-zapier-overview-contentstudio" href="/tools/marketing/marketing-automation-platforms/ai-content-generation/contentstudio" className="text-[#C83803] hover:underline">ContentStudio</Link>&nbsp;and Airia, businesses can automate the entire content lifecycle. This includes content creation, repurposing, and distribution, ensuring that each piece of content achieves maximum impact. In a world where content quickly loses its shine, Zapier provides a sustainable solution to keep content alive and engaging without starting from scratch every time.</p>
            </div>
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Overview</h2>
              <p className="text-base text-white shadow-text pt-3">Zapier is a powerful automation tool that connects your favorite apps and services, enabling seamless workflow automation. As businesses seek to maximize the lifespan of their content, Zapier plays a crucial role in AI <GlossaryLink slug="content-repurposing">content repurposing</GlossaryLink>. By integrating with platforms like&nbsp;<Link id="tools-marketing-zapier-overview-jasper-ai-lg" href="/tools/marketing/marketing-automation-platforms/ai-content-generation/jasper" className="text-[#C83803] hover:underline">Jasper AI</Link>&nbsp;and&nbsp;<Link id="tools-marketing-zapier-overview-copy-lg" href="/tools/marketing/marketing-automation-platforms/ai-content-generation/copy" className="text-[#C83803] hover:underline">Copy.ai</Link>, Zapier automates the transformation of content into various formats, ensuring it reaches a broader audience without the need for manual intervention.</p><p className="text-base text-white shadow-text pt-3">In the context of AI&nbsp;<Link id="tools-marketing-zapier-overview-ai-content-repurposing-lg" href="/blog/marketing/marketing-automation-platforms/ai-content-repurposing" className="text-[#C83803] hover:underline">content repurposing</Link>, Zapier enables businesses to automate repetitive tasks, reducing the time and effort required to manage content across multiple platforms. For example, once a blog post is created using Jasper AI, Zapier can automatically distribute it to social media platforms, <GlossaryLink slug="marketing-automation">email marketing</GlossaryLink> tools, or content management systems. This not only saves time but also ensures consistency and accuracy across all channels.</p><p className="text-base text-white shadow-text pt-3">Zapier's ability to connect with over 3,000 apps makes it an indispensable tool for small businesses looking to extend the reach of their content. Unlike traditional methods that require constant production of new material, Zapier leverages existing content, transforming it into new formats and distributing it efficiently. This approach not only reduces costs but also increases engagement by keeping content fresh and relevant.</p><p className="text-base text-white shadow-text pt-3">By using Zapier in conjunction with AI tools like&nbsp;<Link id="tools-marketing-zapier-overview-contentstudio-lg" href="/tools/marketing/marketing-automation-platforms/ai-content-generation/contentstudio" className="text-[#C83803] hover:underline">ContentStudio</Link>&nbsp;and Airia, businesses can automate the entire content lifecycle. This includes content creation, repurposing, and distribution, ensuring that each piece of content achieves maximum impact. In a world where content quickly loses its shine, Zapier provides a sustainable solution to keep content alive and engaging without starting from scratch every time.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
