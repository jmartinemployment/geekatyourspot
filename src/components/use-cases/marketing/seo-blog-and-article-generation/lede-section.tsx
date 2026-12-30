import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faTriangleExclamation,
  faWandMagicSparkles,
  faMagnifyingGlass,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function LedeSection() {
  const points = [
    { icon: faClock, color: "text-[#C83803]", label: "Time Constraints & Bottlenecks" },
    { icon: faTriangleExclamation, color: "text-white", label: "Risk of Human Error" },
    { icon: faWandMagicSparkles, color: "text-[#BF5934]", label: "Automated Content Generation" },
    { icon: faMagnifyingGlass, color: "text-[#C83803]", label: "Data-Driven SEO Insights" },
    { icon: faArrowTrendUp, color: "text-white", label: "Higher Search Rankings" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Imagine spending countless hours brainstorming topics, researching <GlossaryLink slug="keyword-density">keywords</GlossaryLink>, and drafting articles, only to find your content still isn&apos;t ranking well in search engines. Many small businesses in Miami-Dade, Broward, and Palm Beach counties face this daily grind. The process is not only time-consuming but also fraught with the risk of human error, leading to missed opportunities and wasted resources.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Enter AI-driven tools like <strong><GlossaryLink slug="chatgpt">ChatGPT</GlossaryLink></strong> and <strong>Surfer SEO</strong>. These tools are transforming content creation by automating much of the labor-intensive work. They help generate high-quality, <GlossaryLink slug="search-engine-optimization">SEO-optimized</GlossaryLink> blog posts and articles with a fraction of the effort, allowing you to focus on strategy and creativity. With AI, you can produce content faster, reduce errors, and improve search engine rankings.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        In today&apos;s fast-paced digital landscape, small businesses often struggle to keep up with the demands of content creation. The traditional approach to writing SEO-optimized blogs and articles is both time-consuming and costly. It involves extensive research, meticulous drafting, and constant updates to align with ever-changing SEO algorithms. This not only drains resources but also leaves room for errors, resulting in missed opportunities and suboptimal marketing outcomes.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        AI-driven content creation tools offer a solution to these challenges. By automating the tedious aspects of content generation, tools like <strong><Link id={`use-cases-marketing-seo-blog-and-article-generation-lede-frase${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-content-generation/frase" className="text-[#C83803] hover:underline">Frase</Link></strong> and <strong><GlossaryLink slug="claude-ai">Claude</GlossaryLink></strong>, businesses can streamline their workflow and focus on strategic growth. These tools analyze data and generate content that is not only relevant but also optimized for search engines, ensuring higher visibility and engagement.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Geek @ Your Spot LLC is here to help you harness the power of AI to transform your content strategy. Whether it&apos;s through accelerated deployment of AI tools, custom workflow configuration, or integration into existing systems, we provide the expertise to make your content creation process more efficient and effective. Our services are tailored to save you time, reduce errors, and ultimately drive better marketing results.
      </p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`overcoming-traditional-content-creation-challenges${idSuffix}`}>Overcoming Traditional Content Creation Challenges</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Traditional content creation is riddled with challenges that can hinder a business&apos;s ability to maintain a consistent online presence. The manual nature of the process often leads to bottlenecks, delaying the publication of timely content. Moreover, keeping up with SEO best practices requires constant vigilance and adaptation, which can be overwhelming for small teams.
      </p>
      <h4 className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`time-constraints-and-resource-allocation${idSuffix}`}>Time Constraints and Resource Allocation</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Creating quality content demands significant time and effort. Small businesses with limited staff may find it challenging to allocate resources effectively, often resulting in delayed content delivery and a lack of consistency.
      </p>
      <h4 className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`risk-of-human-error${idSuffix}`}>Risk of Human Error</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Manual content creation is prone to errors, from factual inaccuracies to SEO missteps. These mistakes can impact a business&apos;s credibility and visibility online, undermining marketing efforts.
      </p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`embracing-ai-for-enhanced-content-creation${idSuffix}`}>Embracing AI for Enhanced Content Creation</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        AI tools like <strong>HubSpot AI</strong> and <strong>Keyword Insights</strong> offer advanced capabilities that enhance content creation processes. By leveraging AI, businesses can produce high-quality content that resonates with their audience and ranks well in search engines, all while saving time and reducing costs.
      </p>
      <h4 className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`automated-content-generation${idSuffix}`}>Automated Content Generation</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        AI tools can generate content drafts based on specified keywords and topics, significantly reducing the time spent on writing. This automation allows businesses to scale their content efforts without a proportional increase in resources.
      </p>
      <h4 className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id={`seo-optimization-and-data-driven-insights${idSuffix}`}>SEO Optimization and Data-Driven Insights</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        With AI, businesses can gain insights into the latest SEO trends and optimize their content accordingly. This <GlossaryLink slug="analytics">data-driven</GlossaryLink> approach ensures that content not only reaches the target audience but also achieves higher search engine rankings.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">For a shorter overview, read <Link id={`use-cases-marketing-seo-blog-and-article-generation-lede-blog${idSuffix}`} href="/blog/marketing/unlocking-the-potential-of-ai-in-seo-content-creation" className="text-[#C83803] hover:underline">AI in SEO Content Creation</Link> on our blog.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">SEO blog and article generation is one stage of the <Link id={`use-cases-marketing-seo-blog-and-article-generation-lede-content-creation${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms" className="text-[#C83803] hover:underline">Marketing Automation Platforms (MAP)</Link>.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="transforming-content-creation-with-ai">Transforming Content Creation with AI</h2>
            </div>
            <div className="col-span-12">
              {body()}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="transforming-content-creation-with-ai-desktop-lg">Transforming Content Creation with AI</h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
