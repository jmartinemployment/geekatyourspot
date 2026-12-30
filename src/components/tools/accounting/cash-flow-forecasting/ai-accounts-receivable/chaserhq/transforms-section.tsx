import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRobot,
  faBolt,
  faArrowsRotate,
  faMoneyBillWave,
  faPlug,
} from "@fortawesome/free-solid-svg-icons";
export default function TransformsSection() {
  const points = [
    { icon: faRobot, color: "text-[#C83803]", label: "AI-Driven Collections" },
    { icon: faBolt, color: "text-white", label: "Faster Invoice Delivery" },
    { icon: faArrowsRotate, color: "text-[#C83803]", label: "Automated Recurring Billing" },
    { icon: faMoneyBillWave, color: "text-white", label: "Flexible Payment Methods" },
    { icon: faPlug, color: "text-[#C83803]", label: "Live Accounting Sync" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Chaserhq revolutionizes the way small businesses handle accounts receivable by automating many of the
        processes that traditionally consume valuable time and resources. By automating reminders, Chaserhq ensures
        that follow-ups are consistent and timely, reducing the risk of late payments and improving cash flow
        predictability.</p>
      <p className="text-base text-white shadow-text pt-3">
        One of the key features of Chaserhq is its ability to customize automated reminder emails. This ensures that
        each message is courteous, personalized, and aligns with the business&#39;s brand. By automating these
        communications, businesses can maintain professionalism and improve client relationships without the manual
        effort typically required.</p>
      <p className="text-base text-white shadow-text pt-3">
        Chaserhq also allows businesses to prioritize their efforts by identifying which invoices are most at risk
        of late payment. This means that staff can focus their efforts where they will have the most impact, rather
        than treating all invoices as equally urgent. This targeted approach helps to optimize the use of resources
        and ensures that high-value clients receive the attention they deserve.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform&#39;s forecasting capabilities provide businesses with a clear, forward-looking view of
        expected payments. By integrating real-time data from connected accounting systems, Chaserhq updates
        forecasts to account for overdue invoices, disputes, and expected payment dates. This real-time insight
        allows businesses to plan budgets and resources more effectively, reducing uncertainty and helping them to
        take control of their cash flow.</p>
      <p className="text-base text-white shadow-text pt-3">
        By automating the AI accounts receivable process, Chaserhq reduces the administrative burden on
        staff, freeing them up to focus on core business activities. This not only improves operational efficiency
        but also enhances the overall financial health of the business. With Chaserhq, small businesses can move
        beyond manual processes and embrace a more streamlined, automated approach to managing receivables.</p>
      <p className="text-base italic text-white shadow-text pt-3">
        &quot;Built directly on Chaser’s receivables data and your connected accounting system, forecasts update in
        real time and account for overdue invoices, disputes, expected payment dates, and installment
        plans.&quot;&nbsp;
        <a id={`tools-accounting-accounts-receivable-chaserhq-transforms-source${idSuffix}`}
          href="https://www.chaserhq.com/receivables-forecast"
          target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">
          Chaser
        </a></p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="how-chaserhq-transforms-ai-accounts-receivable">
                How Chaserhq Transforms AI Accounts Receivable
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="how-chaserhq-transforms-ai-accounts-receivable-lg">
                How Chaserhq Transforms AI Accounts Receivable
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
