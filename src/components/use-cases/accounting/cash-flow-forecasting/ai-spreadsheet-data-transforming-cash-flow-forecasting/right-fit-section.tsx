
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMoneyBillTrendUp,
  faScaleBalanced,
  faServer,
  faUserCheck,
  faChartBar,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faMoneyBillTrendUp, color: "text-white", label: "Complex Cash Flows" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "Cost vs. Complexity" },
    { icon: faServer, color: "text-white", label: "Tech Stack Readiness" },
    { icon: faUserCheck, color: "text-[#0B162A]", label: "Team Buy-In" },
    { icon: faChartBar, color: "text-white", label: "Dynamic Scenario Planning" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        AI Spreadsheet Data systems can
        revolutionize&nbsp;cash
        flow forecasting, but they are not a one-size-fits-all solution. For businesses like
        Maria&#39;s in Miami, the decision to automate hinges on specific factors. The key is understanding when
        automation can deliver clear benefits and when it might not be the best fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses dealing with frequent cash flow fluctuations and complex financial data, like those in
        Miami-Dade, Broward, and West Palm Beach counties, automation offers significant advantages. Automation can
        streamline processes by integrating data from various sources like bank accounts, invoicing software, and
        payroll systems. This eliminates the manual data entry that often leads to human error and outdated
        information, providing a more accurate and timely financial overview.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, automation isn&#39;t always the right path. For businesses with straightforward financial
        operations and minimal transactions, the cost and complexity of implementing an automated system may
        outweigh the benefits. These businesses might manage effectively with a well-maintained manual process,
        especially if their cash flow is stable and predictable.</p>
      <p className="text-base text-white shadow-text pt-3">
        The decision to automate should also consider the readiness of the existing technology infrastructure.
        Companies with outdated systems or incompatible software may face significant challenges during integration.
        In such cases, the upheaval and cost of upgrading systems could be prohibitive.</p>
      <p className="text-base text-white shadow-text pt-3">
        Additionally, the human factor cannot be overlooked. Successful automation requires buy-in from the team.
        Without it, the transition can meet resistance, leading to underutilization of the new system. Teams must be
        ready to adapt to new processes and confident in using new tools.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses heavily reliant on spreadsheets, tools like Cashflowfrog and Floatapp can offer advanced
        functionalities, such as real-time data integration and comprehensive scenario planning. Clockwork, for
        instance, directly connects with QuickBooks and Xero, automating the reconciliation of financial models with
        live data, which is particularly beneficial for businesses needing dynamic forecasting capabilities.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the decision to implement AI spreadsheet data should be based on an analysis of current
        pain points, the potential for process improvement, and the resources available for implementation and
        ongoing management. For businesses like Maria’s, where time savings and data accuracy are critical,
        automation could be a transformative step forward.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="determining-when-ai-spreadsheet-data-is-the-right-solution" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Determining When AI Spreadsheet Data is the Right Solution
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
              <h2 id="determining-when-ai-spreadsheet-data-is-the-right-solution-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Determining When AI Spreadsheet Data is the Right Solution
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
