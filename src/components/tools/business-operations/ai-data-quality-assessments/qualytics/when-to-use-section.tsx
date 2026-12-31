import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDatabase, faBullseye, faRobot, faShieldHalved, faChartLine } from "@fortawesome/free-solid-svg-icons";

export default function WhenToUseSection() {
  const points = [
    { icon: faDatabase, color: "text-white", label: "Clean Campaign Data" },
    { icon: faBullseye, color: "text-[#0B162A]", label: "Accurate Ad Targeting" },
    { icon: faRobot, color: "text-white", label: "Automated Validation" },
    { icon: faShieldHalved, color: "text-[#0B162A]", label: "Reduced Human Error" },
    { icon: faChartLine, color: "text-white", label: "Maximized Ad ROI" },
  ];

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5">
            <div className="col-span-7">
              <h2 className="text-white text-left text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When to Use</h2>
            </div>
            <div className="col-span-5"></div>
            <div className="col-span-12">
              <p className="text-base text-white shadow-text pt-3">Qualytics is particularly beneficial for businesses looking to optimize their ad spend by ensuring data quality. If
                your organization struggles with inconsistent data that affects your ad campaigns, Qualytics can provide the
                solution you need. By automating data quality checks, the platform allows you to focus on strategic decisions rather
                than data cleanup.</p>
              <p className="text-base text-white shadow-text pt-3">For companies using platforms like Omneky or&nbsp;Madgicx, where data-driven&nbsp;decisions are critical, Qualytics can
                enhance the effectiveness of these tools by providing reliable data inputs. This leads to more accurate targeting
                and better ROI on ad spend.</p>
              <p className="text-base text-white shadow-text pt-3">Businesses looking to reduce manual intervention in their ad management processes will find Qualytics invaluable. By
                automating data validation and anomaly detection, the platform minimizes the risk of human error and ensures that
                your marketing strategies are backed by solid data.</p>
              <p className="text-base text-white shadow-text pt-3">In summary, if your goal is to maximize the efficiency of your marketing budget and improve the accuracy of your ad
                spend optimization efforts, Qualytics offers the tools and capabilities to achieve these objectives. By ensuring
                data quality, it supports more effective use of AI-driven ad platforms, ultimately leading to better business
                outcomes.</p>
            </div>
          </div>
        </div >
      </section >
      <section className="min-h-screen bg-[#8C4E2A] text-white hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When to Use</h2>
              <p className="text-base text-white shadow-text pt-3">Qualytics is particularly beneficial for businesses looking to optimize their ad spend by ensuring data quality. If
                your organization struggles with inconsistent data that affects your ad campaigns, Qualytics can provide the
                solution you need. By automating data quality checks, the platform allows you to focus on strategic decisions rather
                than data cleanup.</p>
              <p className="text-base text-white shadow-text pt-3">For companies using platforms like Omneky or&nbsp;Madgicx, where data-driven&nbsp;decisions are critical, Qualytics can
                enhance the effectiveness of these tools by providing reliable data inputs. This leads to more accurate targeting
                and better ROI on ad spend.</p>
              <p className="text-base text-white shadow-text pt-3">Businesses looking to reduce manual intervention in their ad management processes will find Qualytics invaluable. By
                automating data validation and anomaly detection, the platform minimizes the risk of human error and ensures that
                your marketing strategies are backed by solid data.</p>
              <p className="text-base text-white shadow-text pt-3">In summary, if your goal is to maximize the efficiency of your marketing budget and improve the accuracy of your ad
                spend optimization efforts, Qualytics offers the tools and capabilities to achieve these objectives. By ensuring
                data quality, it supports more effective use of AI-driven ad platforms, ultimately leading to better business
                outcomes.</p>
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
        </div >
      </section >
    </>
  );
}
