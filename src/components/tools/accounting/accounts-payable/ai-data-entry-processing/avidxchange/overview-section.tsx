import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRobot,
  faBolt,
  faCoins,
  faShieldHalved,
  faEye,
} from "@fortawesome/free-solid-svg-icons";

export default function OverviewSection() {
  const points = [
    { icon: faRobot, color: "text-[#C83803]", label: "AI Data Capture" },
    { icon: faBolt, color: "text-white", label: "Faster Vendor Payments" },
    { icon: faCoins, color: "text-[#C83803]", label: "Lower Operating Costs" },
    { icon: faShieldHalved, color: "text-white", label: "Stronger AP Security" },
    { icon: faEye, color: "text-[#C83803]", label: "Real-Time Data Access" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Picture your <GlossaryLink slug="accounts-payable">accounts payable</GlossaryLink> team, buried under a
        mountain of paper invoices, each one representing a potential error waiting to happen. Every day, they
        manually enter data, double-check figures, and chase down missing information. This tedious process not
        only eats up valuable time but also introduces the risk of costly mistakes. In a world where every
        minute counts and accuracy is paramount, relying on manual processes is like using a typewriter in the
        digital age.</p>
      <p className="text-base text-white shadow-text pt-3">
        This is where AvidXchange steps in. By automating invoice management, businesses can eliminate the
        cumbersome manual&nbsp;<Link id={`tools-accounting-data-entry-avidxchange-overview-data-entry${idSuffix}`} href="/use-cases/accounting/accounts-payable/ai-data-entry-processing" className="text-[#C83803] hover:underline">data entry</Link>&nbsp;process. With <GlossaryLink slug="ai">AI</GlossaryLink>&nbsp;and&nbsp;
        <GlossaryLink slug="machine-learning">machine learning</GlossaryLink>, AvidXchange captures data with
        precision, reducing errors and freeing up your team to focus on strategic tasks. The result? Faster
        payments, reduced operational costs, and increased control over your accounts payable workflow.
        It&#39;s not just about saving time. It&#39;s about transforming your entire financial process into a
        well-oiled machine. AvidXchange offers a suite of tools designed to streamline your AP operations. From
        eliminating paper-based processes to providing real-time data access, these solutions enhance
        efficiency and bolster security. Whether you&#39;re a small business or a large enterprise, integrating
        AI-powered automation into your workflow is no longer a luxury. It&#39;s a necessity to stay
        competitive. Ready to see the change for yourself?&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-avidxchange-overview-demonstration${idSuffix}`} className="text-[#C83803] hover:underline">
          Book a demonstration
        </a>&nbsp;today and watch your AP process transform.</p>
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
