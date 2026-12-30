import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faCheckDouble,
  faFilter,
  faPlug,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";

export default function DataValidationCleaningSection() {
  const points = [
    { icon: faTriangleExclamation, color: "text-[#C83803]", label: "Early Anomaly Flags" },
    { icon: faCheckDouble, color: "text-white", label: "Cross-Source Consistency" },
    { icon: faFilter, color: "text-[#BF5934]", label: "Automated Data Cleaning" },
    { icon: faPlug, color: "text-[#C83803]", label: "Ad Platform Integration" },
    { icon: faArrowTrendUp, color: "text-white", label: "Improved Campaign ROI" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Poor data quality is a significant hurdle in automated ad spend optimization. Inconsistent data can lead to misguided
        spending decisions, resulting in wasted budget and missed opportunities. Ensuring high-quality data is crucial for
        accurate insights and effective ad strategies.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        To address this, Geek @ Your Spot LLC assists organizations in implementing robust data quality assessments. By
        leveraging advanced tools and methodologies, businesses can ensure that their data is reliable and actionable. This
        section delves into how data quality can be improved using specific tools and techniques.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Identify and correct data anomalies early to prevent faulty analysis.</li>
        <li>Validate data sources to maintain consistency and accuracy.</li>
        <li>Automate data cleaning processes to save time and reduce errors.</li>
      </ul>
      <h3 id={`tools-for-data-validation${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Tools for Data Validation</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Data validation is critical in ensuring that the information driving ad spend decisions is accurate and consistent.
        Tools like&nbsp;
        <Link id={`ad-spend-optimization-validation-anomalo${idSuffix}`}
        href="/tools/business-operations/ai-data-quality-assessments/anomalo" className="text-[#C83803] hover:underline">
        Anomalo
      </Link>&nbsp;and&nbsp;
        <Link id={`ad-spend-optimization-validation-great-expectations${idSuffix}`}
        href="/tools/business-operations/ai-data-quality-assessments/great-expectations" className="text-[#C83803] hover:underline">
        Great Expectations
      </Link>&nbsp;offer automated solutions to monitor data quality. These tools can identify anomalies and
        inconsistencies in real-time, providing alerts that allow for swift corrective action. By integrating these tools,
        Geek @ Your Spot LLC helps businesses maintain high data quality standards, which are essential for optimizing ad
        spend.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Using these solutions, a hypothetical marketing team could reduce the incidence of data errors by 30%, leading to
        more reliable ad performance metrics and informed decision-making. This ultimately contributes to more efficient
        budget allocation and improved ROI.</p>
      <h4 id={`anomaly-detection${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Anomaly Detection</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Anomaly detection tools like Anomalo automatically scan datasets to identify unusual patterns that could indicate
        errors or inconsistencies. This proactive approach enables teams to address potential issues before they affect ad
        spend decisions.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        For example, if a data feed suddenly shows a spike in ad impressions without a corresponding increase in clicks,
        Anomalo can flag this as an anomaly, prompting further investigation. This helps ensure that ad budgets are not based
        on faulty data, leading to more accurate spending.</p>
      <h4 id={`data-consistency-checks${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Data Consistency Checks</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Consistent data is foundational for reliable analytics. Great Expectations offers a framework for checking data
        consistency across different sources. This tool helps verify that data remains uniform over time, which is crucial
        for accurate trend analysis and forecasting.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        In an illustrative scenario, a marketing agency could use Great Expectations to routinely validate data from multiple
        ad platforms, ensuring all data aligns correctly. This consistency check allows for smoother integration into
        analytical tools, providing more accurate insights and enhancing decision-making processes.</p>
      <h3 id={`automated-data-cleaning${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Automated Data Cleaning</h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Automated data cleaning is a key component in maintaining data quality, reducing the time spent on manual corrections
        and minimizing human error. Tools such as&nbsp;
        <Link id={`ad-spend-optimization-cleaning-qualytics${idSuffix}`}
        href="/tools/business-operations/ai-data-quality-assessments/qualytics" className="text-[#C83803] hover:underline">
        Qualytics
      </Link>&nbsp;streamline this process by automating the identification and rectification of data errors.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        By employing Qualytics, organizations can automatically clean datasets, ensuring that only accurate data is used for
        ad spend decisions. This not only saves time but also enhances the precision of budget allocations.</p>
      <h4 id={`error-identification-and-correction${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Error Identification and Correction</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Qualytics uses machine learning algorithms to detect errors in datasets, offering suggestions for corrections. This
        reduces the reliance on manual data checks and ensures that data is consistently accurate.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        For instance, in a representative scenario, an e-commerce company could leverage Qualytics to automatically correct
        discrepancies in sales data, ensuring that ad spend reports reflect true performance metrics. This leads to better
        allocation of ad budgets and improved marketing outcomes.</p>
      <h4 id={`integration-with-ad-platforms${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">Integration with Ad Platforms</h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Effective data cleaning tools must integrate seamlessly with ad platforms to provide real-time updates and
        corrections. Qualytics can be configured to work alongside platforms like Google Ads and Facebook Ads, ensuring that
        data is always current and reliable.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        This integration allows marketing teams to make informed decisions quickly, optimizing ad spend based on the most
        accurate data available. In turn, this leads to more strategic ad placements and better overall campaign
        performance.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="ai-data-quality-assessments-validation" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                AI Data Quality Assessments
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
              <h2 id="ai-data-quality-assessments-validation-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                AI Data Quality Assessments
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
