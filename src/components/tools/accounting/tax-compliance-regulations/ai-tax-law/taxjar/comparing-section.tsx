import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScaleBalanced,
  faGaugeHigh,
  faLayerGroup,
  faHeadset,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";

export default function ComparingSection() {
  const points = [
    { icon: faScaleBalanced, color: "text-white", label: "Transparent Pricing Tiers" },
    { icon: faGaugeHigh, color: "text-[#0B162A]", label: "Fast Onboarding Speed" },
    { icon: faLayerGroup, color: "text-white", label: "Broad Platform Support" },
    { icon: faHeadset, color: "text-[#0B162A]", label: "Responsive Expert Support" },
    { icon: faShieldHalved, color: "text-white", label: "Proven Filing Reliability" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        In the realm of
        automated&nbsp;tax
        compliance, many small businesses are bombarded with choices. From managing economic
        nexus to handling multi-state filings, the landscape is filled with solutions that promise to ease the
        burden. TaxJar stands out by offering a comprehensive suite of features specifically designed for small
        businesses dealing with the complexities of tax compliance. Its strength lies in its ability to automate
        the entire process, from calculation to filing, ensuring accuracy and compliance across various
        jurisdictions.</p>
      <p className="text-base text-white shadow-text pt-3">
        Unlike generic accounting software that often requires manual intervention, TaxJar provides a seamless
        experience by integrating directly with popular e-commerce
        and&nbsp;ERP&nbsp;platforms
        like Shopify, QuickBooks, and Salesforce. This integration capability is crucial for businesses that
        operate across multiple sales channels, as it allows for consistent and accurate tax calculations
        without the need for constant manual adjustments.</p>
      <p className="text-base text-white shadow-text pt-3">
        The
        TaxJar&nbsp;API&nbsp;is
        another distinguishing feature. It offers real-time tax rate calculations with sub-25ms response times,
        ensuring that customers receive accurate tax data instantly at checkout. This level of performance is
        particularly important during peak shopping seasons, where delays can lead to lost sales and
        dissatisfied customers. Competitors may offer
        similar&nbsp;API&nbsp;functionalities,
        but TaxJar&#39;s reliability and uptime of 99.99% set it apart, providing peace of mind to business
        owners who cannot afford downtime.</p>
      <p className="text-base text-white shadow-text pt-3">
        One of the unique aspects of TaxJar is its Economic Nexus Insights dashboard. This tool alerts
        businesses when they are approaching nexus thresholds in new states, a feature that is indispensable for
        companies expanding their market reach. While other platforms may offer nexus tracking, TaxJar&#39;s
        dashboard is specifically designed to provide actionable insights, helping businesses stay ahead of
        compliance requirements without the need for a dedicated tax team.</p>
      <p className="text-base text-white shadow-text pt-3">
        TaxJar also simplifies the filing process with its AutoFile feature, which automatically submits returns
        to state tax authorities. This automation not only saves time but also reduces the risk of errors that
        could lead to costly penalties. For businesses that are managing sales tax in multiple states, this
        feature is a game-changer, eliminating the need for manual filing and ensuring compliance with varying
        state laws.</p>
      <p className="text-base text-white shadow-text pt-3">
        In contrast, some other solutions may require businesses to manually input tax data or use third-party
        services for filing. This can lead to discrepancies and errors, particularly in jurisdictions with
        complex tax codes. TaxJar&#39;s ability to automate this process end-to-end provides a significant
        advantage, allowing business owners to focus on growth rather than compliance.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in Miami-Dade, Broward, and West Palm Beach counties, where staying compliant with
        local tax laws is particularly challenging, TaxJar offers a tailored solution that addresses the unique
        needs of this market. By integrating with existing business systems and providing real-time updates on
        tax regulations, TaxJar ensures that businesses can operate smoothly without the constant worry of
        falling out of compliance.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="taxjar-in-the-landscape-of-tax-compliance-solutions" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                TaxJar in the Landscape of Tax Compliance Solutions
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="taxjar-in-the-landscape-of-tax-compliance-solutions-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                TaxJar in the Landscape of Tax Compliance Solutions
              </h2>
              {body}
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
