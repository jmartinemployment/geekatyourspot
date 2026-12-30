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
        Dryrun is particularly well-suited for mid-market businesses looking to enhance their cash flow management
        without the limitations of traditional spreadsheets. Its robust features, such as real-time data
        synchronization and dynamic scenario modeling, make it an ideal choice for companies that require precise
        and adaptable forecasting tools. Businesses operating in volatile markets or those with complex financial
        structures will find Dryrun&#39;s capabilities especially beneficial.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Dryrun may not be necessary for very small businesses with simple cash flow needs or those that do
        not require the advanced features it offers. For these businesses, the cost and complexity of implementing a
        tool like Dryrun might outweigh the benefits. In such cases, simpler tools or even enhanced spreadsheet
        methods might suffice.</p>
      <p className="text-base text-white shadow-text pt-3">
        For those considering Dryrun, the next step is to evaluate how its features align with your specific
        business needs. Consider the level of integration required with your existing systems and the extent to
        which you need to model various financial scenarios. Geek @ Your Spot LLC can assist in this evaluation,
        providing insights into how Dryrun can be configured to meet your unique requirements and ensuring a smooth
        implementation process.</p>
      <p className="text-base text-white shadow-text pt-3">
        Engaging with Geek @ Your Spot LLC offers the advantage of expert guidance in deploying Dryrun. Their local
        expertise in Miami-Dade, Broward, and West Palm Beach counties ensures that your implementation is tailored
        to the regional market conditions and business practices. This personalized approach can significantly
        enhance the effectiveness of Dryrun, making it a valuable asset in your financial management toolkit.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-spreadsheet-data-dryrun-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Who keeps the spreadsheet up to date, and how often?</li>
        <li>Which systems feed it: bank, accounting, billing or manual?</li>
        <li>Who reads the reports?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Dryrun is the tool in this cluster built for complexity, and our post <Link id={`tools-accounting-cash-flow-forecasting-ai-spreadsheet-data-dryrun-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-spreadsheet-data-transforms-cash-flow-forecasting" className="text-[#C83803] hover:underline">Automated Spreadsheets for Cash Flow</Link> sets out the specific jobs it handles: consolidating multiple entities and currencies into one view with real-time conversion, and moving an expected payment date with one click to model a late customer or a delayed vendor without touching the accounting data. The post also answers why a mid-market company should pay for that rather than use a free Excel template. If your business is small and single-entity, the data review and KPI setting in our <Link id={`tools-accounting-cash-flow-forecasting-ai-spreadsheet-data-dryrun-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-spreadsheet-data" className="text-[#C83803] hover:underline">AI Spreadsheet Data</Link> guide will likely point you to a simpler tool, and this page says the same.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-dryrun-right-for-your-business">
                Is Dryrun Right for Your Business?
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-dryrun-right-for-your-business-lg">
                Is Dryrun Right for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
