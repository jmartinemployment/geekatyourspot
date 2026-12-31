import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowsRotate, faShareNodes, faWandMagicSparkles, faPlug, faBullhorn } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function OverviewToolSection() {
  const points = [
    { icon: faArrowsRotate, color: "text-[#C83803]", label: "Content Repurposing" },
    { icon: faShareNodes, color: "text-white", label: "Multi-Channel Reach" },
    { icon: faWandMagicSparkles, color: "text-[#C83803]", label: "AI Format Adaptation" },
    { icon: faPlug, color: "text-white", label: "Platform Scheduling" },
    { icon: faBullhorn, color: "text-[#C83803]", label: "Sustained Engagement" },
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
              <p className="text-base text-white shadow-text pt-3">ContentStudio is a versatile platform designed to help businesses maximize the lifespan of their content through <GlossaryLink slug="machine-learning">AI-driven</GlossaryLink> <Link id="tools-marketing-contentstudio-overview-ai-content-repurposing" href="/blog/marketing/marketing-automation-platforms/ai-content-repurposing" className="text-[#C83803] hover:underline">repurposing</Link>&nbsp;strategies. In a digital landscape where content can quickly become outdated, ContentStudio offers a solution to keep your material fresh and engaging. It enables users to transform existing content into multiple formats, making it accessible and appealing to a broader audience. This tool is particularly beneficial for small teams looking to extend the reach of their content without additional costly investments in new material.</p><p className="text-base text-white shadow-text pt-3">By using ContentStudio, businesses can efficiently manage and repurpose content across various channels such as social media, blogs, and email campaigns. The platform's AI capabilities allow for seamless transformation of content types, ensuring that your message remains consistent and impactful. For example, a blog post can be converted into a series of engaging social media updates or an informative infographic, maximizing the content's reach and effectiveness.</p><p className="text-base text-white shadow-text pt-3">ContentStudio stands out in the AI <GlossaryLink slug="content-repurposing">content repurposing</GlossaryLink> space by offering a comprehensive suite of tools that streamline content management and distribution. It integrates with popular platforms, allowing for easy sharing and scheduling of repurposed content. This not only saves time but also reduces the likelihood of errors and inconsistencies that can occur when content is manually adapted for different formats and platforms.</p><p className="text-base text-white shadow-text pt-3">In an era where content relevance is key to maintaining <GlossaryLink slug="engagement-rate">audience engagement</GlossaryLink>, ContentStudio provides a practical solution for businesses to keep their content alive and pertinent. By leveraging AI technology, it helps users avoid the cycle of constant <GlossaryLink slug="marketing-automation">content creation</GlossaryLink>, focusing instead on maximizing the value of existing assets. This approach not only conserves resources but also enhances audience interaction and satisfaction.</p>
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
              <p className="text-base text-white shadow-text pt-3">ContentStudio is a versatile platform designed to help businesses maximize the lifespan of their content through <GlossaryLink slug="machine-learning">AI-driven</GlossaryLink> <Link id="tools-marketing-contentstudio-overview-ai-content-repurposing-lg" href="/blog/marketing/marketing-automation-platforms/ai-content-repurposing" className="text-[#C83803] hover:underline">repurposing</Link>&nbsp;strategies. In a digital landscape where content can quickly become outdated, ContentStudio offers a solution to keep your material fresh and engaging. It enables users to transform existing content into multiple formats, making it accessible and appealing to a broader audience. This tool is particularly beneficial for small teams looking to extend the reach of their content without additional costly investments in new material.</p><p className="text-base text-white shadow-text pt-3">By using ContentStudio, businesses can efficiently manage and repurpose content across various channels such as social media, blogs, and email campaigns. The platform's AI capabilities allow for seamless transformation of content types, ensuring that your message remains consistent and impactful. For example, a blog post can be converted into a series of engaging social media updates or an informative infographic, maximizing the content's reach and effectiveness.</p><p className="text-base text-white shadow-text pt-3">ContentStudio stands out in the AI <GlossaryLink slug="content-repurposing">content repurposing</GlossaryLink> space by offering a comprehensive suite of tools that streamline content management and distribution. It integrates with popular platforms, allowing for easy sharing and scheduling of repurposed content. This not only saves time but also reduces the likelihood of errors and inconsistencies that can occur when content is manually adapted for different formats and platforms.</p><p className="text-base text-white shadow-text pt-3">In an era where content relevance is key to maintaining <GlossaryLink slug="engagement-rate">audience engagement</GlossaryLink>, ContentStudio provides a practical solution for businesses to keep their content alive and pertinent. By leveraging AI technology, it helps users avoid the cycle of constant <GlossaryLink slug="marketing-automation">content creation</GlossaryLink>, focusing instead on maximizing the value of existing assets. This approach not only conserves resources but also enhances audience interaction and satisfaction.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
