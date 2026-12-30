import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faPlug,
  faChartLine,
  faHandshake,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
export default function RightFitSection() {
  const points = [
    { icon: faUsers, color: "text-[#C83803]", label: "Built For SMBs" },
    { icon: faPlug, color: "text-white", label: "QuickBooks & Xero Ready" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Stronger Cash Control" },
    { icon: faHandshake, color: "text-white", label: "Guided Local Onboarding" },
    { icon: faClipboardCheck, color: "text-[#C83803]", label: "Clear Next Steps" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Chaserhq is designed to cater to small businesses that need to manage their AI accounts receivable
        efficiently while minimizing manual intervention. Its features are particularly well-suited for businesses
        in Miami-Dade, Broward, and West Palm Beach counties that experience challenges such as frequent small
        transactions and seasonal revenue fluctuations.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform is ideal for businesses that require a high level of customization and integration with
        existing financial systems. If your business already uses tools like Xero or Stripe, Chaserhq offers
        seamless integration, making it easy to incorporate into your current workflow. This integration capability
        helps maintain data accuracy and ensures that financial information is always up-to-date, which is critical
        for making strategic business decisions.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Chaserhq may not be the best fit for businesses that operate on a very tight budget or those that
        do not require the advanced forecasting and integration features it offers. The platform&#39;s pricing
        model, which includes a monthly fee, might be a consideration for businesses with limited financial
        resources. It&#39;s important to weigh the cost against the benefits of improved cash flow management and
        reduced administrative workload.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses unsure about whether Chaserhq is the right fit, Geek @ Your Spot LLC offers consultation services
        to help evaluate its suitability. They can assist in assessing your current accounts receivable processes
        and determine how Chaserhq can address specific pain points. With their expertise, businesses can make an
        informed decision about whether to implement Chaserhq or consider alternative solutions.</p>
      <p className="text-base text-white shadow-text pt-3">
        Ultimately, Chaserhq is a powerful tool for businesses looking to enhance their AI accounts receivable processes through automation and integration. For those in South Florida, partnering with Geek @ Your Spot LLC can ensure a smooth implementation, allowing businesses to focus on growth and customer
        satisfaction.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when&nbsp;
        <a href="#consultationAppointment2xl" id={`tools-accounting-accounts-receivable-chaserhq-right-fit-consultation${idSuffix}`} className="text-[#C83803] hover:underline">
          booking your free consultation
        </a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>About how many invoices do you send a month?</li>
        <li>How do customers usually pay you?</li>
        <li>What is the hardest part of collecting?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        The one published figure in this cluster belongs to Chaserhq. Our post <Link id={`tools-accounting-cash-flow-forecasting-ai-accounts-receivable-chaserhq-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/how-automated-accounts-receivable-can-transform-your-cash-flow" className="text-[#C83803] hover:underline">Automated Receivables and Cash Flow</Link> reports its users’ average 14-day reduction in days sales outstanding in 2024 and explains how the late payment predictor sorts invoices into risk brackets. It also states the catch, which is that the brackets only help a business that acts on them promptly, so the monthly fee buys nothing for a team that still reviews its aging report twice a month. Our <Link id={`tools-accounting-cash-flow-forecasting-ai-accounts-receivable-chaserhq-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-accounts-receivable" className="text-[#C83803] hover:underline">AI Accounts Receivable</Link> guide covers the goal-setting and the small-scale pilot that turn those risk scores into a collection routine for a business with seasonal swings and many small invoices.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-chaserhq-the-right-choice-for-your-business">
                Is Chaserhq the Right Choice for Your Business?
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="is-chaserhq-the-right-choice-for-your-business-lg">
                Is Chaserhq the Right Choice for Your Business?
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
