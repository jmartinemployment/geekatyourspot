import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faChartLine, faTriangleExclamation, faClipboardCheck, faHandshake } from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Hands-On SMB Owners" },
    { icon: faChartLine, color: "text-white", label: "Clear Cash Runway" },
    { icon: faTriangleExclamation, color: "text-[#C83803]", label: "Early Shortfall Warnings" },
    { icon: faClipboardCheck, color: "text-white", label: "Clean Ledger Readiness" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Setup Support" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Take the Helm is built for small businesses that struggle with unpredictable cash flow, scattered
        spreadsheets, and too much manual data entry. If you are a business owner in Miami-Dade, Broward, or
        West Palm Beach juggling invoices, bills, and payroll with no single source of truth, Take the Helm is
        designed for you. It is not for every company, and knowing where it fits, and where it does not, will
        save you time and money.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Take the Helm fits best for companies with a few to a few dozen employees, where the owner or a small finance team handles most of the accounting tasks.</li>
        <li>If your business relies on QuickBooks Online, Xero, or Sage for accounting, Take the Helm plugs in directly. There is no need to rip out your current system or learn a new accounting platform.</li>
        <li>If you want to move away from manual spreadsheet forecasting, but do not want the overhead of a full&nbsp;ERP, Take the Helm gives you automation, scenario planning, and live dashboards without a six-month rollout.</li>
        <li>For teams that need to see the cash impact of every decision, when to pay a bill, when to hire, how to handle a late customer payment, Take the Helm’s visual tools and scenario sandbox make it possible to plan with confidence.</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        But Take the Helm is not the right fit for every business. If you need deep inventory management,
        manufacturing resource planning, or HR modules built in, you will not find them here. Take the Helm
        focuses on cash flow,&nbsp;accounts payable, and
        accounts receivable. It does not try to be a
        complete&nbsp;ERP&nbsp;or replace your payroll system. If your
        business has outgrown the standard workflows of QuickBooks or Xero and needs industry-specific modules,
        a larger&nbsp;ERP&nbsp;may be the better investment.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your team already has a dedicated finance department, custom reporting needs that go far beyond cash
        flow, or operates across multiple entities with complex consolidations, Take the Helm may not scale to
        match. The tool is built for speed, simplicity, and hands-on control, qualities that matter most to
        small teams who cannot afford to wait for IT support or a consultant to make changes.</p>
      <p className="text-base text-white shadow-text pt-3">
        For the businesses Take the Helm does serve, the next step is not to buy software and hope it works.
        Success comes from getting the right data in, mapping it cleanly, and configuring the tool to match your
        real processes, how your team sends invoices, pays vendors, and tracks cash. This is where Geek @ Your Spot LLC comes in. The consultancy handles the heavy lifting: integrating Take the Helm with your current
        accounting system, mapping your data for accuracy and consistency, and setting up the rules that
        automate your&nbsp;cash flow forecasting. They
        do not just drop off the software, they make sure it fits your actual workflow, so you see value from
        the first week, not after months of trial and error.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are tired of waiting until the end of the month to find out if you can cover payroll, or if you
        have lost too many hours fixing spreadsheet errors, Take the Helm is worth a close look. It is not a
        generic dashboard or a one-size-fits-all tool. It is a focused solution for small businesses that need
        to see, plan, and control cash flow without adding headcount or complexity. The next step is to get your
        current accounting data in order and talk through your real process with an implementation expert. That
        is how you turn Take the Helm from another app into the nerve center of your AI resource planning.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-accounting-ai-resource-planning-takethehelm-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How do you track cash flow today?</li>
        <li>Do you use an accounting system? If so, which accounting system do you use?</li>
        <li>How far ahead would you like to see?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Take the Helm’s claim is a visual runway, and our post <Link id={`tools-accounting-cash-flow-forecasting-ai-resource-planning-takethehelm-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/intelligent-resource-planning-for-small-businesses-how-to-fix-cash-flow-headaches-in-south-florida" className="text-[#C83803] hover:underline">AI Resource Planning for Cash Flow</Link> shows how it is meant to work for a small team: every inflow and outflow on one drag-and-drop timeline, historical payment data predicting when a receipt will actually clear, and the end of Friday afternoons spent guessing whether payroll will go through. The post is also direct that the tool only works when it is connected to real accounting and bank data rather than a copied spreadsheet. The data quality assessment and the parallel pilot in our <Link id={`tools-accounting-cash-flow-forecasting-ai-resource-planning-takethehelm-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-resource-planning" className="text-[#C83803] hover:underline">AI Resource Planning</Link> guide make that connection to QuickBooks Online, Xero or Sage before anyone relies on the runway.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-take-the-helm-works-for-who-should-look-elsewhere-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Take the Helm Works For, Who Should Look Elsewhere, and What to Do Next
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
              <h2 id="who-take-the-helm-works-for-who-should-look-elsewhere-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Take the Helm Works For, Who Should Look Elsewhere, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
