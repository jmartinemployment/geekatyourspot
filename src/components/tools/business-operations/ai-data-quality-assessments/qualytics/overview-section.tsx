import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardCheck, faBolt, faPlug, faShieldHalved, faChartLine } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function OverviewToolSection() {
  const points = [
    { icon: faClipboardCheck, color: "text-[#C83803]", label: "Automated Validation" },
    { icon: faBolt, color: "text-white", label: "Accelerated Rollout" },
    { icon: faPlug, color: "text-[#C83803]", label: "Ad Platform Sync" },
    { icon: faShieldHalved, color: "text-white", label: "Data Governance" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Higher Budget ROI" },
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
              <p className="text-base text-white shadow-text pt-3">Qualytics is a data quality management platform designed to enhance the reliability and accuracy of your <GlossaryLink slug="analytics">data-driven</GlossaryLink>&nbsp;decisions. In the context of automated <GlossaryLink slug="dynamic-creative-optimization">ad spend optimization</GlossaryLink>, Qualytics plays a crucial role by ensuring that the
                data feeding into your ad platforms is clean, consistent, and actionable. This is especially important for
                businesses in Miami-Dade, Broward, and Palm Beach counties looking to maximize their marketing budgets without the usual pitfalls
                of manual ad management.</p>
              <p className="text-base text-white shadow-text pt-3">Traditional ad management often suffers from data inconsistencies and inaccuracies, leading to ineffective ad spend.
                Qualytics addresses these issues by automating data quality checks and validations. This ensures that the data used
                in platforms like Google Ads Smart Bidding is accurate and reliable, allowing for more precise bid adjustments and
                targeting strategies.</p>
              <p className="text-base text-white shadow-text pt-3">With Qualytics, businesses can reduce the time spent on manual data cleaning and focus on strategic decision-making.
                The platform integrates seamlessly with existing systems, facilitating an accelerated deployment process. By
                maintaining high data quality, Qualytics supports tools like Google Ads Smart Bidding and Salesforce Einstein,
                enhancing their effectiveness in optimizing ad spend and improving <GlossaryLink slug="kpi">ROI</GlossaryLink>.</p>
              <p className="text-base text-white shadow-text pt-3">Qualytics provides a robust framework for data validation, anomaly detection, and data governance. This ensures that
                marketing teams can trust the data they use for campaign optimization, leading to more consistent and successful
                outcomes. By automating these processes, Qualytics not only saves time but also reduces errors, ultimately resulting
                in happier customers and a more efficient use of marketing budgets.</p>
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
              <p className="text-base text-white shadow-text pt-3">Qualytics is a data quality management platform designed to enhance the reliability and accuracy of your <GlossaryLink slug="analytics">data-driven</GlossaryLink>&nbsp;decisions. In the context of automated <GlossaryLink slug="dynamic-creative-optimization">ad spend optimization</GlossaryLink>, Qualytics plays a crucial role by ensuring that the
                data feeding into your ad platforms is clean, consistent, and actionable. This is especially important for
                businesses in Miami-Dade, Broward, and Palm Beach counties looking to maximize their marketing budgets without the usual pitfalls
                of manual ad management.</p>
              <p className="text-base text-white shadow-text pt-3">Traditional ad management often suffers from data inconsistencies and inaccuracies, leading to ineffective ad spend.
                Qualytics addresses these issues by automating data quality checks and validations. This ensures that the data used
                in platforms like Google Ads Smart Bidding is accurate and reliable, allowing for more precise bid adjustments and
                targeting strategies.</p>
              <p className="text-base text-white shadow-text pt-3">With Qualytics, businesses can reduce the time spent on manual data cleaning and focus on strategic decision-making.
                The platform integrates seamlessly with existing systems, facilitating an accelerated deployment process. By
                maintaining high data quality, Qualytics supports tools like Google Ads Smart Bidding and Salesforce Einstein,
                enhancing their effectiveness in optimizing ad spend and improving <GlossaryLink slug="kpi">ROI</GlossaryLink>.</p>
              <p className="text-base text-white shadow-text pt-3">Qualytics provides a robust framework for data validation, anomaly detection, and data governance. This ensures that
                marketing teams can trust the data they use for campaign optimization, leading to more consistent and successful
                outcomes. By automating these processes, Qualytics not only saves time but also reduces errors, ultimately resulting
                in happier customers and a more efficient use of marketing budgets.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
