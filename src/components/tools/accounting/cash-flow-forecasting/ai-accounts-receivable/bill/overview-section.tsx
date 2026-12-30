import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileInvoiceDollar,
  faEnvelope,
  faChartLine,
  faClock,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function OverviewSection() {
  const points = [
    { icon: faFileInvoiceDollar, color: "text-[#C83803]", label: "Automated Invoicing" },
    { icon: faEnvelope, color: "text-white", label: "Timely Payment Reminders" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Steady Cash Flow" },
    { icon: faClock, color: "text-white", label: "Hours Saved Weekly" },
    { icon: faRocket, color: "text-[#C83803]", label: "Sustainable Business Growth" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Take the example of Maria Sanchez, who owns a small graphic design firm in Miami and finds herself
        drowning in unpaid invoices every month. Her clients, many of whom are reliable local businesses, often
        delay payments, leaving Maria to
        juggle her cash flow. The tedious process of manually following up on each invoice consumes hours she could
        spend growing her business. As the end of the month approaches, Maria faces the daunting task of reconciling
        payments, sending reminders, and worrying about her bottom line.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses like Maria&#39;s, managing&nbsp;<Link id={`tools-accounting-accounts-receivable-bill-overview-accounts-receivable${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-accounts-receivable" className="text-[#C83803] hover:underline">accounts receivable</Link>&nbsp;can be a significant drain on resources.
        In Miami-Dade, Broward, and West Palm Beach counties, many owners share Maria&#39;s frustration. They
        struggle with manual invoicing, tracking who has paid and who hasn&#39;t, and the time-consuming follow-up
        reminders. These tasks not only eat into potential growth time but also increase the risk of errors and
        missed payments, which can severely impact cash flow.</p>
      <p className="text-base text-white shadow-text pt-3">
        Enter AI accounts receivable solutions. By automating the invoicing process, businesses can
        drastically reduce the time spent on these administrative tasks. Solutions like those offered by BILL allow
        for the automatic generation and sending of invoices, payment tracking, and even automated payment
        reminders. This not only frees up valuable time but also improves the accuracy and reliability of financial
        records. For businesses in South Florida, adopting such technology means not just saving time, but also
        improving cash flow stability and customer relations.</p>
      <p className="text-base text-white shadow-text pt-3">
        With AI accounts receivable, Maria no longer spends her evenings chasing payments. Instead, she
        relies on a system that sends out invoices, tracks payments, and nudges her clients automatically. This
        transformation allows her to focus on creative work and business expansion, confident that her cash flow is
        under control. For small business owners across the region, embracing automation in accounts receivable is
        not just a convenience; it’s a strategic move towards sustainable growth.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview">
                Overview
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview-lg">
                Overview
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
