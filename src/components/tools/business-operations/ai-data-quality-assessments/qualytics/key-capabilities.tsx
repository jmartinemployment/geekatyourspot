import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faListCheck, faMagnifyingGlassChart, faPlug, faShieldHalved, faBell } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function KeyCapabilitiesSection() {
  const points = [
    { icon: faListCheck, color: "text-[#C83803]", label: "Automated Checks" },
    { icon: faMagnifyingGlassChart, color: "text-white", label: "Anomaly Detection" },
    { icon: faPlug, color: "text-[#C83803]", label: "Seamless Integration" },
    { icon: faShieldHalved, color: "text-white", label: "Data Governance" },
    { icon: faBell, color: "text-[#C83803]", label: "Custom Alerts" },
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
              <ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3">
                <li>Automated Data Quality Checks: Qualytics automates the process of checking data quality, ensuring that the
                  information used for ad spend optimization is accurate and reliable. This reduces the need for manual data
                  validation, saving time and reducing errors.</li>
                <li>Anomaly Detection: The platform uses <GlossaryLink slug="machine-learning">machine learning</GlossaryLink> algorithms to detect anomalies in data patterns. This
                  helps in identifying potential issues before they impact ad spend decisions, ensuring that campaigns are
                  based on consistent and correct data.</li>
                <li>Seamless Integration: Qualytics integrates smoothly with existing ad management tools like Smartly.io and
                  AdCreative.ai, enhancing their capabilities by providing high-quality data inputs.</li>
                <li>Data Governance: The platform provides comprehensive data governance features, ensuring compliance with data
                  standards and protocols. This is crucial for maintaining trust in the data used for automated&nbsp;<Link id="tools-marketing-qualytics-key-capabilities-ad-spend-optimization" href="/use-cases/marketing/ad-spend-optimization" className="text-[#C83803] hover:underline">ad spend optimization</Link>.</li>
                <li>Customizable Alerts: Users can set up alerts for specific data quality issues, allowing for quick action to
                  be taken when anomalies are detected. This proactive approach helps in maintaining the integrity of&nbsp;data-driven&nbsp;decisions.</li>
              </ul>
              <p className="text-base text-white shadow-text pt-3">Qualytics enhances the effectiveness of automated ad spend optimization tools by ensuring that the underlying data
                is of the highest quality. By integrating with platforms like HubSpot and Advantage, it provides a unified view of
                data quality across various marketing channels. This holistic approach ensures that marketing strategies are based
                on reliable data, leading to more effective campaigns and better allocation of ad budgets.</p>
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
              <ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3">
                <li>Automated Data Quality Checks: Qualytics automates the process of checking data quality, ensuring that the
                  information used for ad spend optimization is accurate and reliable. This reduces the need for manual data
                  validation, saving time and reducing errors.</li>
                <li>Anomaly Detection: The platform uses <GlossaryLink slug="machine-learning">machine learning</GlossaryLink> algorithms to detect anomalies in data patterns. This
                  helps in identifying potential issues before they impact ad spend decisions, ensuring that campaigns are
                  based on consistent and correct data.</li>
                <li>Seamless Integration: Qualytics integrates smoothly with existing ad management tools like Smartly.io and
                  AdCreative.ai, enhancing their capabilities by providing high-quality data inputs.</li>
                <li>Data Governance: The platform provides comprehensive data governance features, ensuring compliance with data
                  standards and protocols. This is crucial for maintaining trust in the data used for automated&nbsp;<Link id="tools-marketing-qualytics-key-capabilities-ad-spend-optimization-lg" href="/use-cases/marketing/ad-spend-optimization" className="text-[#C83803] hover:underline">ad spend optimization</Link>.</li>
                <li>Customizable Alerts: Users can set up alerts for specific data quality issues, allowing for quick action to
                  be taken when anomalies are detected. This proactive approach helps in maintaining the integrity of&nbsp;data-driven&nbsp;decisions.</li>
              </ul>
              <p className="text-base text-white shadow-text pt-3">Qualytics enhances the effectiveness of automated ad spend optimization tools by ensuring that the underlying data
                is of the highest quality. By integrating with platforms like HubSpot and Advantage, it provides a unified view of
                data quality across various marketing channels. This holistic approach ensures that marketing strategies are based
                on reliable data, leading to more effective campaigns and better allocation of ad budgets.</p>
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
