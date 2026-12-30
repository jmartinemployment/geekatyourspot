import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faTriangleExclamation,
  faClock,
  faHandshake,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function OverviewSection() {
  const points = [
    { icon: faShieldHalved, color: "text-[#C83803]", label: "Automated Fraud Controls" },
    { icon: faTriangleExclamation, color: "text-white", label: "Early Anomaly Flagging" },
    { icon: faClock, color: "text-[#C83803]", label: "Faster Payment Cycles" },
    { icon: faHandshake, color: "text-white", label: "Stronger Supplier Trust" },
    { icon: faRocket, color: "text-[#C83803]", label: "Sustainable Financial Health" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Under the dim fluorescent lights of a small Miami-Dade county office, a local business owner sifts
        through a towering pile of invoices. Each paper represents a potential error, a duplicate payment, or
        worse, a fraudulent transaction. The manual process is not just time-consuming; it&#39;s riddled with
        risks that threaten the financial stability of the business. Mistakes in this crucial area can lead to
        financial losses and erode trust with suppliers.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses juggling multiple invoices daily, the danger of duplicate payments and fraud looms
        large. Each transaction must be meticulously reviewed, and even a minor oversight can result in
        significant financial repercussions. This labor-intensive process drains resources, increases the
        chance of human error, and slows down payment cycles, making it difficult to maintain healthy cash flow
        and supplier relationships.</p>
      <p className="text-base text-white shadow-text pt-3">
        Automated&nbsp;<Link id={`tools-accounting-fraud-controls-tipalti-overview-fraud-controls${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-fraud-duplicate-payment-controls" className="text-[#C83803] hover:underline">Fraud &amp; Duplicate Payment Controls</Link>&nbsp;offer a solution to these pervasive issues. By
        integrating <GlossaryLink slug="ai">AI</GlossaryLink>-driven systems, businesses can streamline
        their <GlossaryLink slug="accounts-payable">accounts payable</GlossaryLink> processes, reducing manual
        workload and minimizing errors. These controls flag anomalies and duplicates early, ensuring that only
        legitimate transactions proceed. This shift not only saves time but also delivers peace of mind by
        safeguarding against fraud, allowing small business owners to focus on growth rather than
        administrative headaches.</p>
      <p className="text-base text-white shadow-text pt-3">
        In the competitive landscape of West Palm Beach, Broward, and Miami-Dade counties, implementing these
        automated solutions is not just about efficiency; it&#39;s about survival. Businesses that adopt such
        tools can better allocate their resources, enhance compliance, and build stronger relationships with
        suppliers. The transition to automated systems represents a strategic move towards more sustainable
        operations, securing both the present and future financial health of small enterprises.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview">
                Overview
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview-lg">
                Overview
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
