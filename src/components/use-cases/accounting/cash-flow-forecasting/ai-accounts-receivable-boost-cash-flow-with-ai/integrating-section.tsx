import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckDouble,
  faClock,
  faGauge,
  faMagnifyingGlass,
  faNetworkWired,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function IntegratingSection() {
  const points = [
    { icon: faMagnifyingGlass, color: "text-white", label: "Audit Data Sources" },
    { icon: faNetworkWired, color: "text-[#0B162A]", label: "API Data Pipelines" },
    { icon: faClock, color: "text-white", label: "Historical Cohort Data" },
    { icon: faCheckDouble, color: "text-[#0B162A]", label: "Data Validation" },
    { icon: faGauge, color: "text-white", label: "Streamlined Dashboards" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Implementing AI accounts receivable (AR) systems requires careful integration with a business&#39;s
        existing data infrastructure. This integration is not just about connecting software; it&#39;s about
        ensuring that all financial data flows seamlessly between systems, providing real-time insights and accurate
        forecasting.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first step in this process is to evaluate the current state of your data. This involves identifying the
        key data sources that will feed into the AR system. Typically, these include your accounting
        software,&nbsp;<GlossaryLink slug="erp" className="text-[#0B162A] hover:underline">ERP</GlossaryLink>&nbsp;systems, and customer relationship
        management (<GlossaryLink slug="crm" className="text-[#0B162A] hover:underline">CRM</GlossaryLink>) platforms. The goal is to ensure that the AR system
        receives accurate, up-to-date information about invoices, payments, and customer interactions.</p>
      <p className="text-base text-white shadow-text pt-3">
        For example, Chaserhq offers receivables forecasting that connects directly with your accounting system,
        updating forecasts in real-time based on overdue invoices, disputes, and expected payment dates. This
        integration allows businesses to move beyond static spreadsheets and manage their cash flow with precision.</p>
      <p className="text-base text-white shadow-text pt-3">
        To achieve this level of integration, businesses need to establish a robust data pipeline. This involves
        using APIs to connect different software platforms, ensuring that data flows smoothly without manual
        intervention. APIs are crucial for maintaining data integrity and allowing systems to communicate
        effectively.</p>
      <p className="text-base text-white shadow-text pt-3">
        Integration also involves ensuring that the AR system can access historical data. This historical
        perspective is essential for accurate forecasting and risk assessment. Upflow, for instance, uses billing
        cohort data to predict cash inflows, allowing finance teams to make informed decisions about future revenue
        streams.</p>
      <p className="text-base text-white shadow-text pt-3">
        It&#39;s important to address&nbsp;data quality&nbsp;issues
        during integration. Inaccurate or incomplete data can lead to unreliable forecasts and ineffective AR
        management. Businesses should implement validation processes to ensure data accuracy and consistency. This
        might involve using data quality tools to clean and standardize information before it enters the AR system.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, consider the user experience. Integration should not create additional complexity for users.
        Instead, it should streamline workflows and make it easier for finance teams to access the information they
        need. Tools like Invoiced provide real-time insights into cash flow, helping businesses manage their
        accounts receivable more effectively by offering intuitive dashboards and reporting features.</p>
      <p className="text-base text-white shadow-text pt-3">
        Overall, integrating automated AR systems with existing data infrastructure is a strategic process that
        requires careful planning and execution. By ensuring seamless data flow and addressing quality issues,
        businesses can enhance their financial operations and achieve more
        accurate&nbsp;cash flow forecasting.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="integrating-ai-accounts-receivable-systems-with-existing-data-infrastructure" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Integrating AI Accounts Receivable Systems with Existing Data Infrastructure
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="integrating-ai-accounts-receivable-systems-with-existing-data-infrastructure-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Integrating AI Accounts Receivable Systems with Existing Data Infrastructure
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
