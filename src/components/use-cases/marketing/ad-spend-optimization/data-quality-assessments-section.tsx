import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faClipboardCheck,
  faGauge,
  faCoins,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function DataQualityAssessmentsSection() {
  const points = [
    { icon: faMagnifyingGlass, color: "text-white", label: "Anomaly Detection" },
    { icon: faClipboardCheck, color: "text-[#0B162A]", label: "Pipeline Validation" },
    { icon: faGauge, color: "text-white", label: "Real-Time Monitoring" },
    { icon: faCoins, color: "text-[#0B162A]", label: "Smarter Budget Allocation" },
    { icon: faCircleCheck, color: "text-white", label: "Confident Decisions" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Inaccurate or incomplete data can severely hamper the effectiveness of ad spend optimization. Poor data quality leads
        to misguided strategies, resulting in wasted budgets and suboptimal performance. Conducting regular data quality
        assessments is crucial to ensure that decisions are based on reliable information.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Tools like&nbsp;
        <Link id={`ad-spend-optimization-dq-anomalo${idSuffix}`}
        href="/tools/business-operations/ai-data-quality-assessments/anomalo" className="text-[#0B162A] font-bold hover:underline">
        Anomalo
      </Link>&nbsp;and&nbsp;
        <Link id={`ad-spend-optimization-dq-monte-carlo${idSuffix}`}
        href="/tools/business-operations/ai-data-quality-assessments/monte-carlo" className="text-[#0B162A] font-bold hover:underline">
        Monte Carlo
      </Link>&nbsp;help automate the detection of data anomalies. These platforms use machine learning algorithms to
        identify inconsistencies and missing data points, alerting marketers to potential issues before they impact campaign
        performance.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Geek @ Your Spot LLC leverages these tools to audit and cleanse client data, ensuring that the inputs driving AI models
        are accurate and comprehensive. This process includes setting up automated alerts for data discrepancies and
        providing actionable insights for improvement.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Improved accuracy in campaign targeting and performance measurement.</li>
        <li>Reduced risk of misallocated budgets due to faulty data.</li>
        <li>Enhanced confidence in decision-making, backed by reliable data.</li>
      </ul>
      <h3 id={`ensuring-data-integrity${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Ensuring Data Integrity</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Data integrity is essential for any AI-driven marketing strategy. Without it, the insights derived from data analysis
        can be misleading, leading to poor strategic decisions. Tools like&nbsp;
        <Link id={`ad-spend-optimization-dq-great-expectations${idSuffix}`}
        href="/tools/business-operations/ai-data-quality-assessments/great-expectations" className="text-[#0B162A] font-bold hover:underline">
        Great Expectations
      </Link>&nbsp;provide frameworks for maintaining data quality by validating, documenting, and testing data pipelines
        regularly.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Geek @ Your Spot LLC helps businesses set up these frameworks, ensuring continuous monitoring and validation of data
        pipelines. This proactive approach minimizes the risk of data-related errors, supporting more effective ad spend
        optimization.</p>
      <h4 id={`automated-data-monitoring${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Automated Data Monitoring</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Automated data monitoring is a critical component of maintaining high data quality. By using tools like&nbsp;
        <Link id={`ad-spend-optimization-dq-qualytics${idSuffix}`}
        href="/tools/business-operations/ai-data-quality-assessments/qualytics" className="text-[#0B162A] font-bold hover:underline">
        Qualytics
      </Link>, businesses can track data flow and integrity in real-time, ensuring that errors are caught and corrected
        swiftly. This reduces the manual effort required for data validation, allowing teams to focus on strategic
        initiatives.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Geek @ Your Spot LLC supports the implementation of these automated systems, providing training and ongoing support to
        ensure that businesses can maintain the highest standards of data quality with minimal disruption.</p>
      <h4 id={`addressing-data-anomalies${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Addressing Data Anomalies</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Data anomalies can lead to incorrect assumptions and flawed marketing strategies. Identifying and addressing these
        anomalies is essential for maintaining the accuracy of ad spend optimization efforts. Platforms like&nbsp;
        <Link id={`ad-spend-optimization-dq-adobe-mix-modeler${idSuffix}`}
        href="/tools/marketing/ad-spend-optimization/ai-precision-lead-acquisition/adobe-mix-modeler" className="text-[#0B162A] font-bold hover:underline">
        Adobe Mix Modeler
      </Link>&nbsp;offer advanced capabilities for anomaly detection, allowing marketers to refine their strategies based
        on accurate data insights.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Geek @ Your Spot LLC assists in configuring these platforms to suit specific business needs, providing a tailored
        approach to anomaly detection that enhances the reliability of marketing data.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5"></div>
            <div className="col-span-7">
              <h2 id="ai-data-quality-assessments-integrity" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                AI Data Quality Assessments:
              </h2>
            </div>
            <div className="col-span-12">
              {body()}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-[#BF5934] text-white py-5 hidden lg:block">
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
              <h2 id="ai-data-quality-assessments-integrity-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                AI Data Quality Assessments:
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
