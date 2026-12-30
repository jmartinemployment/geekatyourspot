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
        Clockwork is designed with small to medium-sized businesses in mind, particularly those that utilize
        QuickBooks or Xero for their accounting needs. Its integration with these platforms is seamless, allowing
        businesses to quickly connect and start using Clockwork&#39;s forecasting capabilities without a lengthy
        setup process.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Clockwork may not be the best fit for every business. Companies that require only basic financial
        reporting or those that are not ready to move away from manual spreadsheet models may find Clockwork&#39;s
        comprehensive features more than they need. It&#39;s designed for businesses that want to
        leverage&nbsp;AI&nbsp;for deeper financial insights and are looking
        to streamline their forecasting processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        For those businesses that do need the advanced capabilities Clockwork offers, the benefits are substantial.
        By automating the creation of a 52-week cash flow forecast and a 5-year financial model, Clockwork saves
        significant time and reduces errors associated with manual data entry. This allows business owners and
        financial managers to focus on strategic decision-making rather than data maintenance.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you&#39;re considering implementing Clockwork, partnering with Geek @ Your Spot LLC can enhance the
        transition. Their expertise in AI implementation ensures that Clockwork integrates smoothly with your
        existing systems, providing training and support tailored to your specific needs. This partnership can be
        particularly beneficial for businesses without a dedicated IT department, ensuring a smooth transition to an
        automated forecasting tool.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, the decision to adopt Clockwork should be based on your business&#39;s specific needs and goals.
        If you&#39;re aiming to improve financial accuracy, reduce manual workload, and gain deeper insights into
        your business&#39;s financial health, Clockwork is a robust solution that can support these objectives.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-spreadsheet-data-clockwork-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Who keeps the spreadsheet up to date, and how often?</li>
        <li>Which systems feed it: bank, accounting, billing or manual?</li>
        <li>Who reads the reports?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Clockwork’s headline claim is a 52-week cash flow forecast and a five-year financial model built from QuickBooks or Xero in five minutes, and our post <Link id={`tools-accounting-cash-flow-forecasting-ai-spreadsheet-data-clockwork-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-spreadsheet-data-transforms-cash-flow-forecasting" className="text-[#C83803] hover:underline">Automated Spreadsheets for Cash Flow</Link> reports that figure as the vendor states it, then shows what the model is for: testing a new hire or a change in operating expenses and seeing the cash effect immediately. It also explains why the over-hiring mistake, a surplus on paper that is already committed to upcoming expenses, is the error a live model prevents. The systems and data review in our <Link id={`tools-accounting-cash-flow-forecasting-ai-spreadsheet-data-clockwork-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-spreadsheet-data" className="text-[#C83803] hover:underline">AI Spreadsheet Data</Link> guide checks whether your ledger is clean enough for that five-minute build to be worth trusting.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-clockwork-right-for-your-business">
                Is Clockwork Right for Your Business?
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-clockwork-right-for-your-business-lg">
                Is Clockwork Right for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
