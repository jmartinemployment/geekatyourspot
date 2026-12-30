import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileInvoiceDollar,
  faEnvelope,
  faChartLine,
  faClock,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";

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
        Every month, small business owners in Miami-Dade, Broward, and West Palm Beach counties face the daunting
        task of managing&nbsp;<Link id={`tools-accounting-accounts-receivable-chaserhq-overview-accounts-receivable${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-accounts-receivable" className="text-[#C83803] hover:underline">accounts receivable</Link>&nbsp;manually. Hours are spent pouring over spreadsheets, sending follow-up
        emails, and making uncomfortable phone calls to clients about overdue invoices. This process not only
        consumes valuable time but also increases the likelihood of errors and strained client relationships. As
        businesses grow, these manual methods become increasingly unsustainable, risking cash flow instability and
        stifling potential growth opportunities.</p>
      <p className="text-base text-white shadow-text pt-3">
        Manual invoicing and payment tracking often lead to delayed payments, affecting the cash flow that small
        businesses critically depend on. The stress of unpredictable income can prevent business owners from making
        confident decisions about hiring, investments, or expansion. Moreover, the administrative burden pulls focus
        from core business activities, potentially jeopardizing service quality and <GlossaryLink slug="customer-satisfaction">customer satisfaction</GlossaryLink>. This
        isn&#39;t just an operational inconvenience; it&#39;s a significant barrier to sustained business growth and
        financial health.</p>
      <p className="text-base text-white shadow-text pt-3">
        AI Accounts Receivable solutions, like those offered by Chaser, transform this outdated process. By
        automating invoicing, reminders, and payment tracking, businesses can ensure more timely payments and reduce
        the time spent on collections by up to 50%. Tools like Chaser not only improve cash flow predictability but
        also enhance customer relationships by maintaining consistent and professional communication. This
        automation allows small businesses to focus on growth and service excellence, rather than being bogged down
        by collection tasks.</p>
      <p className="text-base text-white shadow-text pt-3">
        In the competitive landscape of South Florida, leveraging AI Accounts Receivable can be a
        game-changer for small businesses. It provides a clear, real-time view of expected payments, allowing for
        better financial planning and resource allocation. With less time spent on manual tasks and more reliable
        cash flow, businesses can confidently navigate challenges and seize opportunities, ensuring resilience and
        growth in an ever-changing market.</p>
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
