import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faDatabase,
  faRocket,
  faUsers,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";

export default function NextStepsSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "1. Define DSO Goals" },
    { icon: faDatabase, color: "text-white", label: "2. Assess Data Quality" },
    { icon: faWrench, color: "text-[#BF5934]", label: "3. Select AR Platform" },
    { icon: faRocket, color: "text-[#C83803]", label: "4. Run Pilot Strategy" },
    { icon: faUsers, color: "text-white", label: "5. Train Stakeholders" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Once you&#39;ve decided that AI accounts receivable is the right path for your business, the next
        steps involve careful planning and execution. The process begins with aligning your business objectives with
        the capabilities of the chosen AR tools.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start by clearly defining what you want to achieve with automation. This involves setting measurable goals,
        such as reducing days sales outstanding (DSO) by a specific percentage or improving cash flow
        predictability. Chaserhq, for example, can help categorize receivables and provide insights into payment
        behaviors, aiding in setting realistic targets.</p>
      <p className="text-base text-white shadow-text pt-3">
        Next, assess your current&nbsp;data quality. Ensure that
        your financial data is accurate and up-to-date, as this will form the foundation of your automated system.
        Tools like Upflow integrate seamlessly with
        existing&nbsp;ERP&nbsp;systems, ensuring that data remains
        consistent across platforms. This integration is crucial for maintaining the reliability of your forecasts
        and financial reports.</p>
      <p className="text-base text-white shadow-text pt-3">
        Choosing the right technology is another critical step. Evaluate the features of different automated AR
        tools to find the one that best fits your business needs. For instance, Versapay offers collaborative
        features that enhance customer communication and payment processing, which can be particularly beneficial
        for businesses with a large client base.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, develop a pilot implementation strategy. This involves testing the chosen system on a small scale
        to ensure it meets your expectations. Monitor the initial rollout closely, and be prepared to make
        adjustments based on feedback from users. The goal is to ensure the system integrates smoothly with your
        existing processes and delivers the expected benefits.</p>
      <p className="text-base text-white shadow-text pt-3">
        Throughout this process, maintain open communication with your team. Ensure that all stakeholders understand
        the changes and are trained on the new system. This will help in achieving a smoother transition and
        maximizing the benefits of automation.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`use-cases-accounting-accounts-receivable-next-steps-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How does automated AR improve the accuracy of a&nbsp;<Link id={`use-cases-accounting-accounts-receivable-next-steps-cash-flow-forecasting${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting" className="text-[#C83803] hover:underline">cash flow forecast</Link>?</li>
        <li>What is a &quot;Payment Predictor&quot; or &quot;Customer Risk Score&quot;?</li>
        <li>Can automated forecasting account for unbilled revenue or recurring disputes?</li>
        <li>What data does an automated AR system need to build a cash flow forecast?</li>
        <li>How does automated invoice matching impact cash visibility?</li>
        <li>How do automated AR tools handle &quot;What-If&quot; scenario planning?</li>
        <li>How does forecasting integration optimize collection strategies?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Before you set a target for days sales outstanding, look at the one published figure in this cluster and at what sits behind it. Our post <Link id={`use-cases-accounting-cash-flow-forecasting-ai-accounts-receivable-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-accounts-receivable-can-transform-your-cash-flow" className="text-[#C83803] hover:underline">Automated Receivables and Cash Flow</Link> reports Chaserhq’s 2024 figure of a 14-day average cut in days sales outstanding, explains that Upflow’s real-time forecast is only as accurate as the data fed into it, and spells out where automation still needs a person: disputes, payment discrepancies and client-specific terms. It also makes the case against automating at all for a business with a handful of clients and simple payment terms, which is worth reading before you pay for any of the platforms named above.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="next-steps-for-implementing-ai-accounts-receivable" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Next Steps for Implementing AI Accounts Receivable
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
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
              <h2 id="next-steps-for-implementing-ai-accounts-receivable-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Next Steps for Implementing AI Accounts Receivable
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
