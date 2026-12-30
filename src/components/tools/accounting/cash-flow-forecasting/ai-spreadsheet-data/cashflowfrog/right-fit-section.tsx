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
        Cashflowfrog is particularly suited for small to medium-sized businesses in Miami-Dade, Broward, and West
        Palm Beach counties looking to enhance their&nbsp;cash flow
        forecasting&nbsp;with AI spreadsheet data. It is ideal for business owners who need
        detailed insights into their cash flow, allowing them to make informed decisions quickly. Companies that
        operate in dynamic environments where financial conditions can change rapidly will find Cashflowfrog&#39;s
        real-time updates and scenario modeling invaluable.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Cashflowfrog may not be the best fit for very small businesses with straightforward cash flow needs
        or those that do not require detailed forecasting capabilities. For these businesses, simpler tools might
        suffice, offering basic forecasting functions without the depth or complexity of Cashflowfrog&#39;s
        features.</p>
      <p className="text-base text-white shadow-text pt-3">
        For those considering Cashflowfrog, the next step is to assess the specific needs of your business and how
        they align with the tool&#39;s capabilities. Geek @ Your Spot LLC can assist in this evaluation, providing
        expert guidance on how to best implement Cashflowfrog to meet your unique requirements. This includes
        configuring the tool to integrate seamlessly with your existing systems and ensuring that your team is
        trained to leverage its full potential.</p>
      <p className="text-base text-white shadow-text pt-3">
        A practical approach involves starting with a pilot program to measure the return on investment and ensure
        that Cashflowfrog meets your expectations. By working with Geek @ Your Spot LLC, businesses can benefit from
        tailored implementation strategies that minimize downtime and maximize the tool&#39;s impact. This
        partnership ensures that you are not only adopting a new tool but also enhancing your financial management
        processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, deciding to implement Cashflowfrog should be based on a thorough understanding of its benefits
        and how they align with your business goals. With the right support and configuration, Cashflowfrog can
        transform your cash flow forecasting from a time-consuming task into a strategic advantage.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-spreadsheet-data-cashflowfrog-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Who keeps the spreadsheet up to date, and how often?</li>
        <li>Which systems feed it: bank, accounting, billing or manual?</li>
        <li>Who reads the reports?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Cashflowfrog’s case is granularity, and our post <Link id={`tools-accounting-cash-flow-forecasting-ai-spreadsheet-data-cashflowfrog-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-spreadsheet-data-transforms-cash-flow-forecasting" className="text-[#C83803] hover:underline">Automated Spreadsheets for Cash Flow</Link> shows what that buys: a forecast broken down by class, location and project that tells you which part of the business is strongest and which is lagging, plus the chart-of-accounts mapping that has to be consistent before any of that segmentation means anything. The post is equally clear that a business with a simple structure and low transaction volume may spend more learning a tool than it saves, which is the same line this page draws. The data review and the KPI setting in our <Link id={`tools-accounting-cash-flow-forecasting-ai-spreadsheet-data-cashflowfrog-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-spreadsheet-data" className="text-[#C83803] hover:underline">AI Spreadsheet Data</Link> guide are how we decide which side of that line you fall on.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="who-benefits-most-from-cashflowfrog-and-next-steps">
                Who Benefits Most from Cashflowfrog and Next Steps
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="who-benefits-most-from-cashflowfrog-and-next-steps-lg">
                Who Benefits Most from Cashflowfrog and Next Steps
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
