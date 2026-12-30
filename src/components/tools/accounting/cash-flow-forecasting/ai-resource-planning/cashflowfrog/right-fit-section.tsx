import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faSitemap, faTriangleExclamation, faClipboardCheck, faHandshake } from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Owner & Finance Fit" },
    { icon: faSitemap, color: "text-white", label: "Multi-Entity & Currency" },
    { icon: faTriangleExclamation, color: "text-[#C83803]", label: "Early Cash Dip Alerts" },
    { icon: faClipboardCheck, color: "text-white", label: "Data Quality Check" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Setup Support" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Cashflowfrog is built for small businesses that want live,
        accurate&nbsp;cash flow
        forecasting&nbsp;without the complexity and cost of a
        traditional&nbsp;ERP. It fits best for teams that need clarity
        now, not after a long setup or a round of consulting. If your business is in Miami-Dade, Broward, or
        Palm Beach and you are running QuickBooks, Xero, Zoho Books, Odoo, Sage Intacct, or FreshBooks, or even
        just a bank account and Excel, Cashflowfrog can pull your data straight in and start building forecasts
        on day one.</p>
      <p className="text-base text-white shadow-text pt-3">
        This tool is a strong choice for owners, finance leads, and operations managers who do not have time or
        staff to keep spreadsheets updated or to build forecasts by hand. If your biggest risk is missing a cash
        dip or a late customer payment, Cashflowfrog’s automated alerts and scenario planning will flag issues
        before they become problems. It is also a good fit for businesses with more than one entity, multiple
        currencies, or the need to run side-by-side scenarios, because it automates consolidation and makes
        switching views simple. If your team wants to see both the details and the big picture, with drill-down
        to the source invoice or bill, Cashflowfrog does that without extra configuration.</p>
      <p className="text-base text-white shadow-text pt-3">
        Cashflowfrog is not a fit for every situation. If your business already has a
        full-featured&nbsp;ERP&nbsp;with custom workflows, deep
        inventory management, or industry-specific modules that you rely on daily, Cashflowfrog will not replace
        those systems. It is not designed to be a full&nbsp;ERP&nbsp;or
        to handle complex manufacturing, supply chain, or payroll processing on its own. Instead, it plugs into
        the accounting and banking stack you already have and focuses
        on&nbsp;cash flow forecasting, scenario
        modeling, and live reporting. If you are looking for a tool to run every part of your business, or you
        need a platform that will write back to your ledger and automate every operational process, you will
        need to look elsewhere or use Cashflowfrog alongside a broader system.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams that are still deciding, the next step is to look at what you need from AI Resource Planning. If you are spending hours each week pulling numbers, chasing down late payments, or worrying
        about missing payroll, Cashflowfrog will save you time and reduce stress. If you have outgrown
        spreadsheets but do not want to take on the overhead of a
        full&nbsp;ERP, this is the sweet spot. The 14-day free trial,
        with no credit card required, means you can see your own numbers in the platform before making a
        decision. This lets you judge whether the automation and live forecasting are enough to meet your needs,
        without a long-term commitment or a big upfront investment.</p>
      <p className="text-base text-white shadow-text pt-3">
        As for what happens next, Geek @ Your Spot LLC handles the setup, data mapping, and integration, so you do
        not have to. Their approach is built around a four-phase plan that starts with defining business
        objectives, assessing&nbsp;<GlossaryLink slug="data-quality">data quality</GlossaryLink>, choosing the
        right technologies, and building a strategy that fits your current environment. The goal is to get you
        live with minimal downtime and no disruption to your day-to-day work. If you are not sure whether your
        data is clean enough, or you worry about how the tool will fit with your existing systems, that is part
        of the implementation process. Geek @ Your Spot LLC will walk through the data, configure the rules, and
        make sure Cashflowfrog delivers the outcomes you need. That way, you are not left with another tool to
        manage, you get a working solution that fits your business as it is today.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are on the fence, consider what it would mean to have cash flow forecasts that update themselves,
        alerts before cash gets tight, and a clear view of every entity and currency in one dashboard. For small
        businesses in South Florida, that is the difference between reacting to problems and planning ahead.
        Cashflowfrog is not the only tool in the market, but for teams that want AI Resource Planning
        without the burden of a full&nbsp;ERP, it is one of the few that
        can deliver live value from the first week.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-accounting-ai-resource-planning-cashflowfrog-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How do you track cash flow today?</li>
        <li>Do you use an accounting system? If so, which accounting system do you use?</li>
        <li>How far ahead would you like to see?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Two things in the published material set Cashflowfrog apart, and our post <Link id={`tools-accounting-cash-flow-forecasting-ai-resource-planning-cashflowfrog-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/intelligent-resource-planning-for-small-businesses-how-to-fix-cash-flow-headaches-in-south-florida" className="text-[#C83803] hover:underline">AI Resource Planning for Cash Flow</Link> covers both: visual cash projections that need no setup and refresh on every sync with your accounting system, and a grading of each customer by payment speed that flags the relationships likely to open a cash gap. The post also sets the condition, since Cashflowfrog’s projections depend on regular syncs with QuickBooks and on books that are reconciled and coded consistently. The data quality assessment and the thirty-day benchmark in our <Link id={`tools-accounting-cash-flow-forecasting-ai-resource-planning-cashflowfrog-xlink-pillar${idSuffix}`} href="/use-cases/accounting/cash-flow-forecasting/ai-resource-planning" className="text-[#C83803] hover:underline">AI Resource Planning</Link> guide check that before the free trial becomes a subscription.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-cashflowfrog-is-right-for-who-should-look-elsewhere-and-how-to-decide-what-happens-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Cashflowfrog Is Right For, Who Should Look Elsewhere, and How to Decide What Happens Next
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
              <h2 id="who-cashflowfrog-is-right-for-who-should-look-elsewhere-and-how-to-decide-what-happens-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Cashflowfrog Is Right For, Who Should Look Elsewhere, and How to Decide What Happens Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
