import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faUsers, faLayerGroup, faBolt, faRobot } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function KeyCapabilitiesSection() {
  const points = [
    { icon: faChartLine, color: "text-[#C83803]", label: "Predictive Analytics" },
    { icon: faUsers, color: "text-white", label: "Customer Segmentation" },
    { icon: faLayerGroup, color: "text-[#C83803]", label: "Multi-Channel Control" },
    { icon: faBolt, color: "text-white", label: "Real-Time Insights" },
    { icon: faRobot, color: "text-[#C83803]", label: "Automated Optimization" },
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
              <p className="text-base text-white shadow-text pt-3">Optimove offers a range of capabilities that are crucial for effective automated ad spend optimization. These
                features are designed to provide businesses with the tools they need to maximize their marketing efforts while
                minimizing unnecessary costs.</p>
              <ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3">
                <li>Predictive Analytics: Optimove uses AI-driven predictive analytics to forecast customer behavior and
                  preferences. This allows businesses to tailor their ad campaigns more effectively, ensuring that they reach
                  the right audience with the right message at the right time.</li>
                <li><GlossaryLink slug="user-segmentation">Customer Segmentation</GlossaryLink>: The platform enables detailed customer segmentation, allowing businesses to target
                  specific groups with <GlossaryLink slug="personalized-marketing">personalized marketing</GlossaryLink> strategies. This leads to more efficient ad spend and higher&nbsp;conversion rates.</li>
                <li>Multi-Channel Campaign Management: Optimove supports the management of advertising campaigns across multiple
                  channels, ensuring consistent messaging and strategy. This capability helps businesses maintain a cohesive
                  brand presence while optimizing their ad spend across different platforms.</li>
                <li>Real-Time Data Analysis: With real-time data analysis, Optimove provides actionable insights that help
                  businesses make informed decisions quickly. This feature is essential for adapting to market changes and
                  optimizing ad spend in real-time.</li>
                <li>Automated Campaign Optimization: The platform automates the process of adjusting and optimizing ad campaigns
                  based on performance metrics. This reduces the need for manual intervention and helps businesses focus on
                  strategic planning.</li>
              </ul>
              <p className="text-base text-white shadow-text pt-3">These capabilities make Optimove a comprehensive solution for businesses looking to enhance their ad spend
                efficiency. By automating complex processes and providing deep insights, Optimove helps companies achieve better
                results with less effort.</p>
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
              <p className="text-base text-white shadow-text pt-3">Optimove offers a range of capabilities that are crucial for effective automated ad spend optimization. These
                features are designed to provide businesses with the tools they need to maximize their marketing efforts while
                minimizing unnecessary costs.</p>
              <ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3">
                <li>Predictive Analytics: Optimove uses AI-driven predictive analytics to forecast customer behavior and
                  preferences. This allows businesses to tailor their ad campaigns more effectively, ensuring that they reach
                  the right audience with the right message at the right time.</li>
                <li><GlossaryLink slug="user-segmentation">Customer Segmentation</GlossaryLink>: The platform enables detailed customer segmentation, allowing businesses to target
                  specific groups with <GlossaryLink slug="personalized-marketing">personalized marketing</GlossaryLink> strategies. This leads to more efficient ad spend and higher&nbsp;conversion rates.</li>
                <li>Multi-Channel Campaign Management: Optimove supports the management of advertising campaigns across multiple
                  channels, ensuring consistent messaging and strategy. This capability helps businesses maintain a cohesive
                  brand presence while optimizing their ad spend across different platforms.</li>
                <li>Real-Time Data Analysis: With real-time data analysis, Optimove provides actionable insights that help
                  businesses make informed decisions quickly. This feature is essential for adapting to market changes and
                  optimizing ad spend in real-time.</li>
                <li>Automated Campaign Optimization: The platform automates the process of adjusting and optimizing ad campaigns
                  based on performance metrics. This reduces the need for manual intervention and helps businesses focus on
                  strategic planning.</li>
              </ul>
              <p className="text-base text-white shadow-text pt-3">These capabilities make Optimove a comprehensive solution for businesses looking to enhance their ad spend
                efficiency. By automating complex processes and providing deep insights, Optimove helps companies achieve better
                results with less effort.</p>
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
