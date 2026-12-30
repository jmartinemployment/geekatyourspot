import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faDatabase,
  faGraduationCap,
  faPlug,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function ImplementationSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Goal & KPI Alignment" },
    { icon: faDatabase, color: "text-[#0B162A]", label: "Data Quality Audit" },
    { icon: faPlug, color: "text-white", label: "Seamless Accounting Sync" },
    { icon: faRocket, color: "text-[#0B162A]", label: "Strategic Pilot Rollout" },
    { icon: faGraduationCap, color: "text-white", label: "Ongoing Training & Support" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Implementing an AI accounts receivable solution can be transformative, but its success hinges on
        several critical factors. First and foremost, aligning the solution with your business objectives is
        essential. The tool should address specific inefficiencies and have measurable Key Performance Indicators
        (KPIs) to track improvements.</p>
      <p className="text-base text-white shadow-text pt-3">
        <GlossaryLink slug="data-quality" className="text-[#0B162A] hover:underline">Data
        quality</GlossaryLink>&nbsp;plays a crucial role in the implementation process. Ensuring that your data is
        accurate, complete, and consistent is vital for the system to function correctly. For instance,&nbsp;
        <Link id={`use-cases-accounting-accounts-receivable-implementation-upflow${idSuffix}`}
          href="/tools/accounting/cash-flow-forecasting/ai-accounts-receivable/upflow" className="text-[#0B162A] hover:underline">
          Upflow
        </Link>&#39;s&nbsp;cash flow
        forecasting&nbsp;relies on live receivables data, which means that any errors or
        inconsistencies in data can lead to inaccurate forecasts. Therefore, a thorough data audit and cleansing
        process should precede the deployment of any automated AR solution.</p>
      <p className="text-base text-white shadow-text pt-3">
        Choosing the right technology is another critical step. The chosen platform should integrate seamlessly with
        existing systems such as QuickBooks or Xero to avoid disruptions.&nbsp;
        <Link id={`use-cases-accounting-accounts-receivable-implementation-bill${idSuffix}`}
          href="/tools/accounting/cash-flow-forecasting/ai-accounts-receivable/bill" className="text-[#0B162A] hover:underline">
          Bill
        </Link>, for example, offers integrations that ensure data flows smoothly between accounting systems and the AR
        platform, minimizing manual data entry and errors.</p>
      <p className="text-base text-white shadow-text pt-3">
        Pilot implementations are a strategic way to gauge the solution&#39;s effectiveness before a full-scale
        rollout. By starting small, businesses can identify potential issues and make adjustments without
        significant risk. During this phase, it is crucial to measure the return on investment and gather feedback
        from users to fine-tune the system.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, ongoing support and training are vital to ensure the system&#39;s longevity. Employees should be
        adequately trained to use the system, and support should be readily available to address any issues. This
        ensures that the system remains effective and continues to deliver value over time. By focusing on these
        factors, businesses can ensure that their investment in automated AR solutions yields the desired outcomes
        and transforms their AI accounts receivable process into a robust, efficient, and reliable part of
        their operations.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="ensuring-successful-implementation-of-automated-ar-solutions" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Ensuring Successful Implementation of Automated AR Solutions
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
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
              <h2 id="ensuring-successful-implementation-of-automated-ar-solutions-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Ensuring Successful Implementation of Automated AR Solutions
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
