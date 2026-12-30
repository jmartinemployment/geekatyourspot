import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRobot, faArrowsRotate, faChartPie, faGaugeHigh, faLightbulb } from "@fortawesome/free-solid-svg-icons";

export default function TransformsSection() {
  const points = [
    { icon: faRobot, color: "text-[#C83803]", label: "AI-Driven Data Sync" },
    { icon: faArrowsRotate, color: "text-white", label: "Automated Cash Categorization" },
    { icon: faChartPie, color: "text-[#C83803]", label: "Multi-Dimensional Views" },
    { icon: faGaugeHigh, color: "text-white", label: "Instant Scenario Modeling" },
    { icon: faLightbulb, color: "text-[#C83803]", label: "Actionable Financial Insights" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Take the Helm transforms how small businesses handle their financial data by automating tedious processes
        and providing real-time insights. By integrating with platforms like QuickBooks, Xero, and Sage,
        Take the Helm automates&nbsp;cash flow
        forecasting, eliminating the need for manual spreadsheet updates. This automation saves
        hours each week, allowing finance teams to focus on strategic tasks rather than data entry.</p>
      <p className="text-base text-white shadow-text pt-3">
        One of the key benefits is the removal of errors associated with manual data entry. With Take the Helm,
        businesses can trust that their forecasts are accurate and up-to-date. This reliability is crucial for
        making informed decisions, whether it&#39;s planning for a new project or managing day-to-day
        operations.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform also supports unlimited scenario planning, enabling businesses to test various financial
        strategies without altering their base case. This feature is particularly valuable for businesses in
        dynamic industries, allowing them to adapt quickly to changes in the market.</p>
      <p className="text-base text-white shadow-text pt-3">
        Take the Helm&#39;s drag-and-drop interface makes it easy to adjust forecasts and view different financial
        scenarios. This user-friendly design reduces the learning curve and ensures that even those with limited
        financial expertise can effectively manage their cash flow.</p>
      <p className="text-base text-white shadow-text pt-3">
        Additionally, Take the Helm integrates seamlessly with Veem, allowing businesses to manage and pay
        their&nbsp;<GlossaryLink slug="accounts-payable" className="text-[#0B162A] hover:underline">accounts payable</GlossaryLink>&nbsp;directly from the
        platform. This integration streamlines the payment process, reducing the time spent on administrative
        tasks and ensuring that payments are made on time.</p>
      <blockquote cite="https://takethehelm.app/for-advisors/" className="mt-3 border-l-4 border-white/60 pl-4 italic text-base text-white shadow-text">
        Helm syncs with Xero, QuickBooks Online, and Sage Accounting to build automated cash flow forecasts in
        seconds.</blockquote>
      <p className="text-base text-white shadow-text pt-3">
        Overall, Take the Helm not only simplifies financial management but also enhances the accuracy and
        timeliness of financial data. By removing the manual burden, businesses can focus on growth and
        strategic planning, confident in the knowledge that their financial data is reliable and current.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="ai-spreadsheet-data-what-takethehelm-removes-from-your-week">
                AI Spreadsheet Data: What Take the Helm Removes from Your Week
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="ai-spreadsheet-data-what-takethehelm-removes-from-your-week-lg">
                AI Spreadsheet Data: What Take the Helm Removes from Your Week
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
