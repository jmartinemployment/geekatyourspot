import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardCheck, faShieldHalved, faBolt, faDatabase, faChartLine } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function OverviewToolSection() {
  const points = [
    { icon: faClipboardCheck, color: "text-[#C83803]", label: "Data Validation" },
    { icon: faShieldHalved, color: "text-white", label: "Clean Input Data" },
    { icon: faBolt, color: "text-[#C83803]", label: "Automated Checks" },
    { icon: faDatabase, color: "text-white", label: "Pipeline Reliability" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Stronger Ad ROI" },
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
              <p className="text-base text-white shadow-text pt-3">Great Expectations is a powerful open-source data validation tool designed to ensure data quality and integrity. In
                the context of automated&nbsp;<GlossaryLink slug="dynamic-creative-optimization">ad spend optimization</GlossaryLink>, it plays a crucial role by validating the data used in AI-driven
                marketing strategies. By ensuring that data is accurate, consistent, and reliable, Great Expectations helps
                businesses make informed decisions that optimize their marketing budgets.</p>
              <p className="text-base text-white shadow-text pt-3">Automated&nbsp;<Link id="tools-marketing-great-expectations-overview-ad-spend-optimization" href="/use-cases/marketing/ad-spend-optimization" className="text-[#C83803] hover:underline">ad spend optimization</Link>&nbsp;relies heavily on accurate data to adjust ad bids in real-time. Tools like Google
                Ads Smart Bidding and Advantage use <GlossaryLink slug="machine-learning">machine learning</GlossaryLink> algorithms to maximize return on investment by targeting the
                right audience at the right time. However, the effectiveness of these tools is contingent upon the quality of the
                input data. Great Expectations ensures that the data feeding into these systems is clean and trustworthy, thereby
                enhancing the overall performance of automated ad spend optimization efforts.</p>
              <p className="text-base text-white shadow-text pt-3">By implementing Great Expectations, businesses can reduce the time spent on manual data checks and focus more on
                strategic decision-making. This tool provides a framework for defining, testing, and maintaining data expectations,
                which are essentially the rules that data must meet to be considered valid. With Great Expectations, companies can
                automate the validation process, ensuring that data issues are caught early, thus saving time and reducing the risk
                of costly errors in ad spend strategies.</p>
              <p className="text-base text-white shadow-text pt-3">Great Expectations is particularly beneficial for businesses in Miami-Dade, Broward, and Palm Beach counties facing challenges
                with inefficient ad spend. By integrating this tool into their data pipeline, companies can enhance their&nbsp;<GlossaryLink slug="analytics">data-driven</GlossaryLink> marketing strategies, leading to more effective ad campaigns and ultimately, a better <GlossaryLink slug="kpi">ROI</GlossaryLink>. Whether
                you&#39;re using Omneky or AdCreative.ai, ensuring data quality with Great Expectations can significantly improve
                the outcomes of automated ad spend optimization.</p>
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
              <p className="text-base text-white shadow-text pt-3">Great Expectations is a powerful open-source data validation tool designed to ensure data quality and integrity. In
                the context of automated&nbsp;<GlossaryLink slug="dynamic-creative-optimization">ad spend optimization</GlossaryLink>, it plays a crucial role by validating the data used in AI-driven
                marketing strategies. By ensuring that data is accurate, consistent, and reliable, Great Expectations helps
                businesses make informed decisions that optimize their marketing budgets.</p>
              <p className="text-base text-white shadow-text pt-3">Automated&nbsp;<Link id="tools-marketing-great-expectations-overview-ad-spend-optimization-lg" href="/use-cases/marketing/ad-spend-optimization" className="text-[#C83803] hover:underline">ad spend optimization</Link>&nbsp;relies heavily on accurate data to adjust ad bids in real-time. Tools like Google
                Ads Smart Bidding and Advantage use <GlossaryLink slug="machine-learning">machine learning</GlossaryLink> algorithms to maximize return on investment by targeting the
                right audience at the right time. However, the effectiveness of these tools is contingent upon the quality of the
                input data. Great Expectations ensures that the data feeding into these systems is clean and trustworthy, thereby
                enhancing the overall performance of automated ad spend optimization efforts.</p>
              <p className="text-base text-white shadow-text pt-3">By implementing Great Expectations, businesses can reduce the time spent on manual data checks and focus more on
                strategic decision-making. This tool provides a framework for defining, testing, and maintaining data expectations,
                which are essentially the rules that data must meet to be considered valid. With Great Expectations, companies can
                automate the validation process, ensuring that data issues are caught early, thus saving time and reducing the risk
                of costly errors in ad spend strategies.</p>
              <p className="text-base text-white shadow-text pt-3">Great Expectations is particularly beneficial for businesses in Miami-Dade, Broward, and Palm Beach counties facing challenges
                with inefficient ad spend. By integrating this tool into their data pipeline, companies can enhance their&nbsp;<GlossaryLink slug="analytics">data-driven</GlossaryLink> marketing strategies, leading to more effective ad campaigns and ultimately, a better <GlossaryLink slug="kpi">ROI</GlossaryLink>. Whether
                you&#39;re using Omneky or AdCreative.ai, ensuring data quality with Great Expectations can significantly improve
                the outcomes of automated ad spend optimization.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
