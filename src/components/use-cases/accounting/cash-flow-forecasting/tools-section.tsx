import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate,
  faChartLine,
  faGears,
  faGlobe,
  faLayerGroup,
  faPlug,
} from "@fortawesome/free-solid-svg-icons";


export default function ToolsSection() {
  const points = [
    { icon: faChartLine, color: "text-[#C83803]", label: "Anaplan predictive scenario planning" },
    { icon: faArrowsRotate, color: "text-white", label: "Adaptive Insights rolling forecasts" },
    { icon: faGlobe, color: "text-[#BF5934]", label: "Kyriba global cash visibility" },
    { icon: faLayerGroup, color: "text-[#C83803]", label: "Board unified financial modeling" },
    { icon: faGears, color: "text-white", label: "Automated forecasting and approval workflows" },
    { icon: faPlug, color: "text-[#BF5934]", label: "Custom API and ERP integrations" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">In today&#39;s dynamic financial environment, leveraging AI tools for cash flow forecasting is pivotal for
        businesses aiming to maintain liquidity and optimize financial operations. Geek @ Your Spot LLC, as an AI
        implementation consultancy, focuses on deploying these tools to enhance forecasting accuracy and operational
        efficiency. Here, we explore some of the top AI tools that can be integrated into cash flow forecasting processes to
        provide substantial value.</p>
      <h3 id={`anaplan${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Anaplan</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Anaplan is a comprehensive platform that offers cloud-native planning and performance management solutions. Its
        AI-driven capabilities facilitate dynamic and collaborative planning across various business functions, making it a
        powerful tool for cash flow forecasting.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Advanced predictive analytics for real-time forecasting adjustments.</li>
        <li>Scenario planning that enables businesses to model different financial outcomes.</li>
        <li>Collaborative features that integrate inputs from multiple stakeholders.</li>
        <li>Highly customizable dashboards for detailed financial insights.</li>
      </ul>
      <h4 id={`how-an-ai-implementer-helps-with-anaplan${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">How an AI implementer helps with Anaplan</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">Geek @ Your Spot LLC accelerates Anaplan deployment through pre-configured templates that streamline initial setup,
        significantly reducing time-to-value for organizations. Our expertise in data model design ensures optimal mapping
        of financial data, such as aligning cash inflows and outflows with business-specific categories. We configure
        Anaplan workflows to automate approval processes and scenario planning, enhancing decision-making speed and
        accuracy. Additionally, our team can develop <GlossaryLink slug="custom-script">custom scripts</GlossaryLink> using Anaplan&#39;s API to tailor integrations with
        existing systems, ensuring seamless data flow and enhanced forecasting capabilities.</p>
      <h3 id={`adaptive-insights${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Adaptive Insights</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Adaptive Insights is a business planning cloud platform that offers powerful tools for budgeting, forecasting, and
        reporting. Its intuitive interface and robust analytical capabilities make it an ideal solution for enhancing cash
        flow forecasting accuracy.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Efficient budget management with rolling forecasts.</li>
        <li>Integrated dashboards for real-time financial data visualization.</li>
        <li>Automated reporting features that reduce manual workload.</li>
        <li>Scalable architecture suitable for businesses of all sizes.</li>
      </ul>
      <h4 id={`how-an-ai-implementer-helps-with-adaptive-insights${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">How an AI implementer helps with Adaptive Insights</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">With Adaptive Insights, Geek @ Your Spot LLC expedites deployment by leveraging its user-friendly setup processes and
        guided implementation frameworks. Our consultants design tailored data models to accurately reflect client-specific
        budget structures and cash flow categories. We fine-tune the platform&#39;s automated forecasting workflows,
        ensuring they align with organizational processes and approval hierarchies. For custom development needs, we utilize
        Adaptive Insights&#39; API to build bespoke integrations, enabling seamless interaction with existing financial
        systems and enhancing the overall forecasting ecosystem.</p>
      <h3 id={`kyriba${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Kyriba</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Kyriba is a cloud-based treasury and finance solution that specializes in cash and liquidity management, offering
        sophisticated AI capabilities for cash flow forecasting. Its real-time data processing and predictive analytics are
        key features for financial teams.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Real-time cash visibility across global accounts.</li>
        <li>Predictive analytics for proactive liquidity management.</li>
        <li>Automated cash positioning and forecasting.</li>
        <li>Strong integration capabilities with ERP systems.</li>
      </ul>
      <h4 id={`how-an-ai-implementer-helps-with-kyriba${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">How an AI implementer helps with Kyriba</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">Geek @ Your Spot LLC accelerates Kyriba&#39;s go-live by utilizing its robust integration tools to connect with
        existing financial infrastructures quickly. Our team designs strategic data models that optimize Kyriba&#39;s
        real-time visibility features, ensuring accurate cash flow tracking. We configure Kyriba&#39;s workflow settings to
        automate key processes like cash positioning and forecasting, reducing manual intervention. Moreover, we can
        leverage Kyriba&#39;s API to develop custom solutions that extend its functionality, providing tailored analytics
        and reporting capabilities to fit specific business needs.</p>
      <h3 id={`board${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Board</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">Board is an AI-powered platform that combines business intelligence, performance management, and predictive
        analytics. It is particularly effective for cash flow forecasting due to its ability to unify data and deliver
        actionable insights.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Unified data model for comprehensive financial analysis.</li>
        <li>Predictive analytics to enhance forecast accuracy.</li>
        <li>User-friendly drag-and-drop interface for model adjustments.</li>
        <li>Seamless integration with various data sources.</li>
      </ul>
      <h4 id={`how-an-ai-implementer-helps-with-board${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">How an AI implementer helps with Board</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">At Geek @ Your Spot LLC, we streamline Board&#39;s deployment by leveraging its intuitive interface and pre-built
        models, ensuring a swift transition to live operations. Our consultants develop precise data models that capture all
        relevant financial metrics, enhancing the platform&#39;s unified analytics capabilities. We configure Board&#39;s
        workflows to automate forecasting processes, allowing for rapid scenario analysis and decision-making. If required,
        our team employs Board&#39;s scripting capabilities to customize integrations and automate complex reporting tasks,
        thus enhancing the platform&#39;s utility and reducing forecasting cycle times.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="top-ai-tools-for-cash-flow-forecasting" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Top AI Tools for Cash Flow Forecasting
              </h2>
            </div>
            <div className="col-span-5"></div>
            <div className="col-span-12">
              {body()}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="top-ai-tools-for-cash-flow-forecasting-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Top AI Tools for Cash Flow Forecasting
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
