import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWandMagicSparkles,
  faBullseye,
  faArrowsRotate,
  faGauge,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function DynamicCreativeOptimizationSection() {
  const points = [
    { icon: faWandMagicSparkles, color: "text-white", label: "Automated Ad Creation" },
    { icon: faBullseye, color: "text-[#0B162A]", label: "Personalized Audience Delivery" },
    { icon: faArrowsRotate, color: "text-white", label: "Automated Creative Testing" },
    { icon: faGauge, color: "text-[#0B162A]", label: "Real-Time Performance Insights" },
    { icon: faArrowTrendUp, color: "text-white", label: "Higher Conversion Rates" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        In the modern landscape of digital advertising, marketers face the constant challenge of creating relevant and
        engaging ads that capture audience attention without exceeding budget constraints. Traditional methods of designing
        and testing ads often result in time-consuming processes and increased costs due to trial and error. This is where
        dynamic creative optimization (<GlossaryLink slug="dynamic-creative-optimization">DCO</GlossaryLink>) comes into play, offering a solution to automate and enhance ad creation.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Dynamic creative optimization leverages AI to automatically tailor and deliver personalized ad content to different
        audience segments. This not only saves time but also significantly improves ad performance by ensuring the right
        message reaches the right people at the right time. Tools like&nbsp;
        AdCreative.ai&nbsp;and&nbsp;
        Omneky&nbsp;are at the forefront of this innovation, enabling marketers to automate creative testing and optimize
        content in real-time based on performance data.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        These platforms use machine learning algorithms to analyze user interactions and preferences, dynamically adjusting
        ad elements such as images, text, and calls-to-action to maximize engagement. For instance, a hypothetical retail
        company might use DCO to automatically display different product images to users based on their browsing history,
        increasing the likelihood of conversion without the manual labor traditionally required for such precise
        targeting.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Save time by automating the creative process, reducing the need for manual design revisions.</li>
        <li>Increase ad relevance and performance through personalized content delivery.</li>
        <li>Reduce costs associated with traditional <GlossaryLink slug="a-b-testing">A/B testing</GlossaryLink> methods.</li>
      </ul>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Implementing DCO requires a strategic approach, where understanding customer behavior and segmenting audiences is
        crucial. Geek @ Your Spot LLC can assist businesses in setting up these systems, ensuring that the AI tools align with
        marketing goals and provide measurable results in terms of increased conversion rates and customer engagement.</p>
      <h3 id={`personalization-in-action${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Personalization in Action</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Personalization&nbsp;is a core component of dynamic creative optimization. It involves tailoring ad content to meet the
        specific needs and preferences of individual users. This approach is more than just a buzzword; it&#39;s a practical
        strategy to enhance <GlossaryLink slug="customer-experience">customer experience</GlossaryLink> and drive sales.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Tools like&nbsp;
        <Link id={`ad-spend-optimization-dco-jasper-ai${idSuffix}`}
        href="/tools/marketing/marketing-automation-platforms/ai-content-generation/jasper" className="text-[#C83803] hover:underline">
        Jasper
      </Link>&nbsp;allow marketers to generate personalized copy that resonates with different audience segments. By
        utilizing AI-driven insights, businesses can create narratives that reflect the unique interests and behaviors of
        their customers, leading to higher engagement and conversion rates.</p>
      <h4 id={`implementing-ai-for-personalization${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Implementing AI for Personalization</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        To effectively implement AI for personalization, businesses must first gather and analyze customer data to identify
        distinct audience segments. This data-driven approach enables the creation of tailored ad experiences that speak
        directly to individual preferences. Geek @ Your Spot LLC helps organizations integrate AI solutions like Jasper and
        configure them to analyze behavioral patterns, ensuring that ad content is not only personalized but also aligned
        with broader marketing strategies.</p>
      <h3 id={`creative-testing-automation${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Creative Testing Automation</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Automating the creative testing process is another significant advantage of dynamic creative optimization.
        Traditionally, marketers spend substantial time and resources conducting A/B tests to determine which ad variations
        perform best. However, with AI-powered platforms, this process can be streamlined and optimized.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Platforms like&nbsp;
        Smartly.io&nbsp;facilitate the automation of creative testing by continuously analyzing ad performance and adjusting
        creative elements in real-time. This allows for rapid iteration and improvement, ensuring that only the most
        effective ads are delivered to audiences.</p>
      <h4 id={`real-time-performance-insights${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Real-Time Performance Insights</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Real-time insights are crucial for making informed decisions about ad content. By utilizing tools that offer these
        capabilities, businesses can adapt quickly to market changes and audience responses. Geek @ Your Spot LLC provides
        expertise in setting up these automated systems, ensuring that marketers have access to actionable data that drives
        strategic decisions and enhances ROI.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="dynamic-creative-optimization" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Dynamic Creative Optimization:
              </h2>
            </div>
            <div className="col-span-5"></div>
            <div className="col-span-12">
              {body()}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-[#024059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="dynamic-creative-optimization-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Dynamic Creative Optimization:
              </h2>
              {body("-lg")}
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
