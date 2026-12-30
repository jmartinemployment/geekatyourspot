import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faUserCheck, faLightbulb, faRocket, faHandshake } from "@fortawesome/free-solid-svg-icons";
export default function RightFitSection() {
  const points = [
    { icon: faUsers, color: "text-[#C83803]", label: "Growing Small Businesses" },
    { icon: faUserCheck, color: "text-white", label: "Finance & Ops Teams" },
    { icon: faLightbulb, color: "text-[#C83803]", label: "Multi-Entity Organizations" },
    { icon: faRocket, color: "text-white", label: "Clear Actionable Roadmap" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Confident Next Steps" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Take the Helm is particularly suited for small businesses that require a robust yet flexible solution
        for&nbsp;cash flow forecasting. Its
        integration with popular accounting systems like QuickBooks, Xero, and Sage makes it an ideal choice for
        businesses already using these platforms. The tool&#39;s ability to provide real-time insights and
        automate tedious tasks can significantly reduce the workload for small finance teams, allowing them to
        focus on strategic planning rather than data entry.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Take the Helm might not be the best fit for businesses that have highly specialized or complex
        financial processes that require custom-built solutions. While it offers a high degree of customization,
        there are limits to what can be achieved without custom development work. Businesses with unique needs
        may find that they require additional tools or bespoke solutions to complement Take the Helm&#39;s
        capabilities.</p>
      <p className="text-base text-white shadow-text pt-3">
        For those considering Take the Helm, the next step is to evaluate how well it aligns with your current
        systems and processes. Geek @ Your Spot LLC can assist in this evaluation by providing a detailed analysis
        of your needs and how Take the Helm can be configured to meet them. This consultancy service is invaluable
        for ensuring that the transition to automated&nbsp;cash flow
        forecasting&nbsp;is as smooth and effective as possible.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, Take the Helm offers a powerful combination of features and ease of use that makes it a strong
        contender for small businesses looking to automate their AI spreadsheet data management. By
        leveraging the expertise of Geek @ Your Spot LLC, businesses can ensure that they not only implement the
        tool effectively but also extract maximum value from its capabilities. This partnership can lead to
        significant improvements in efficiency, accuracy, and financial insight.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;<a href="#consultationAppointment2xl"
        id={`tools-accounting-spreadsheet-data-takethehelm-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking your free
        consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Who keeps the spreadsheet up to date, and how often?</li>
        <li>Which systems feed it: bank, accounting, billing or manual?</li>
        <li>Who reads the reports?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Take the Helm’s strength is the way it presents a forecast, and our post <Link id={`tools-accounting-cash-flow-forecasting-ai-spreadsheet-data-takethehelm-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-spreadsheet-data-transforms-cash-flow-forecasting" className="text-[#C83803] hover:underline">Automated Spreadsheets for Cash Flow</Link> describes the two features that justify it for a small finance team: a drag-and-drop timeline for moving expected payment dates to see the effect on the runway, and a shared workspace where named people own and update the forecast. The post pairs that with the ownership problem automation does not solve on its own, since a forecast nobody is accountable for goes stale as fast as a spreadsheet. The training sessions and the review timeline in our <Link id={`tools-accounting-cash-flow-forecasting-ai-spreadsheet-data-takethehelm-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-spreadsheet-data" className="text-[#C83803] hover:underline">AI Spreadsheet Data</Link> guide assign that accountability before Take the Helm is connected to QuickBooks, Xero or Sage.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-takethehelm-right-for-your-business">
                Is Take the Helm Right for Your Business?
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-takethehelm-right-for-your-business-lg">
                Is Take the Helm Right for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
