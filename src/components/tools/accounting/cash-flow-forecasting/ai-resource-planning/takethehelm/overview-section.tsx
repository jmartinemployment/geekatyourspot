import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt, faChartLine, faEye, faShieldHalved, faRocket } from "@fortawesome/free-solid-svg-icons";

export default function OverviewSection() {
  const points = [
    { icon: faBolt, color: "text-[#C83803]", label: "Guided Cash Visibility" },
    { icon: faChartLine, color: "text-white", label: "Rolling Cash Forecasts" },
    { icon: faEye, color: "text-[#C83803]", label: "Clear Runway Tracking" },
    { icon: faShieldHalved, color: "text-white", label: "Fewer Manual Mistakes" },
    { icon: faRocket, color: "text-[#C83803]", label: "Confident Owner Decisions" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Every week, a small business in Miami-Dade closes its books with a mix of hope and anxiety. Their sales
        team updates numbers in one spreadsheet, payroll runs from another file, and supplier invoices trickle
        in by email. With no central view, the owner learns about a cash shortfall only when the bank balance
        drops lower than expected. It is not one missed payment, it is a cycle: delayed customer collections,
        bills that pile up without warning, and a sense that the business is always reacting, never planning.</p>
      <p className="text-base text-white shadow-text pt-3">
        This is the cost of operating with scattered records and legacy tools. Small businesses in Miami-Dade, Broward, and West Palm Beach lose sleep over unpredictable accounts receivable cycles, bills that appear out of
        nowhere, and hours spent fixing errors in old spreadsheets. The real pain is not just about the time
        lost. It is about having no clear picture of what money is coming in, what is going out, and when. A
        single month of missed collections or unexpected expenses can throw off payroll, delay supplier
        payments, and put future plans on hold. For many,&nbsp;<Link id={`tools-accounting-ai-resource-planning-takethehelm-overview-ai-resource-planning${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-resource-planning" className="text-[#C83803] hover:underline">AI Resource Planning</Link>&nbsp;remains out of reach,
        not because they do not see the benefit, but because mapping messy data into a working system seems
        impossible without blowing the budget.</p>
      <p className="text-base text-white shadow-text pt-3">
        AI Resource Planning changes the equation. Instead of wrestling with manual updates and slow
        reporting, a well-implemented AI workflow connects sales, expenses, and cash flow in one place. It
        automatically pulls live numbers from your accounting tools, flags overdue payments, and gives you a
        real-time picture of your cash runway. You see what is coming before it hits. With this, small teams
        save hundreds of hours a year, cut costly errors, and make decisions based on facts, not guesses. For
        local businesses in South Florida, it means knowing if you can hire, invest, or pay yourself, without
        waiting for the next crisis to decide for you.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC builds these solutions for small businesses across West Palm Beach, Broward and
        Miami-Dade. We start by cleaning up your existing data, mapping what matters, and implementing
        affordable tools that fit your team’s real workflow. The result: a system that cuts wasted hours and
        brings clarity to your cash flow, so you grow with confidence instead of reacting to the next surprise.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="overview" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Overview
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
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
              <h2 id="overview-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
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
