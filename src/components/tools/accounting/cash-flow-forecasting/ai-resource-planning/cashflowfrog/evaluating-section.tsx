
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faFileInvoiceDollar, faCalendarCheck, faScaleBalanced, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Small Business Fit" },
    { icon: faFileInvoiceDollar, color: "text-[#0B162A]", label: "Transparent Per-Entity Pricing" },
    { icon: faCalendarCheck, color: "text-white", label: "14-Day Free Trial" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "Complements Your Ledger" },
    { icon: faMagnifyingGlass, color: "text-white", label: "Traceable Source Numbers" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Cashflowfrog is designed for small businesses that want live,
        accurate&nbsp;cash
        flow forecasting&nbsp;without the overhead of building or maintaining a
        complex&nbsp;ERP. The
        right fit is a team that needs to see real-time cash position, test scenarios, and consolidate multiple
        accounts or entities, without hiring a dedicated finance specialist to keep forecasts up to date. If
        your business runs on QuickBooks, Xero, Sage Intacct, Odoo, Zoho Books, or FreshBooks, or if your cash
        is spread across multiple banks, Cashflowfrog connects directly and starts working with minimal
        friction.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform’s flexibility is in how it adapts to your business structure and workflow. You can include
        or exclude any account, break down forecasts by entity, location, department, class, or project, and
        switch perspectives from daily to quarterly. For businesses that outgrow a single-entity,
        single-currency setup, Cashflowfrog offers unlimited consolidation and native multi-currency support. If
        you need to model what happens when a big customer pays late or a new expense lands, scenario planning
        is built in, not a bolt-on. This is especially valuable for teams dealing with seasonal swings or
        unpredictable client payments.</p>
      <p className="text-base text-white shadow-text pt-3">
        Automation is not just a convenience; it is a necessity for small teams with limited accounting
        headcount. Cashflowfrog automates the forecasting process, reduces manual data entry, and flags errors
        before they become problems. AI-driven suggestions and rule-based projections mean the forecast stays
        current as your business evolves. The platform also covers payment matching, automatic reconciliation,
        and branded reporting, removing the need for separate tools or manual workarounds.</p>
      <p className="text-base text-white shadow-text pt-3">
        When it comes to pricing, Cashflowfrog offers a 14-day free trial with no credit card required and full
        access from day one. This allows you to see how the system fits your workflow and data before
        committing. The platform’s pricing is transparent and per-entity, with no hidden implementation fees or
        lock-in. For most small businesses, this means you pay only for what you use and can scale up as your
        needs grow. If you are comparing with
        traditional&nbsp;ERP&nbsp;or
        custom spreadsheet solutions, the difference is not just in cost but in speed to value, most businesses
        get their first live forecast within minutes of connecting their data.</p>
      <p className="text-base text-white shadow-text pt-3">
        Judging fit also means looking at what Cashflowfrog does not do. It is not a
        full&nbsp;ERP, and it
        does not replace your accounting ledger. It reads data from your existing systems, builds forecasts, and
        helps you plan. If your books are not up to date or your transactions are not recorded promptly, the
        forecast will reflect those gaps. Cashflowfrog does not support every accounting platform, if you use
        NetSuite, Microsoft Dynamics, or Sage 50, you will need to connect via bank feeds or spreadsheet import
        rather than a direct sync. For teams that want to automate every workflow, Cashflowfrog covers cash
        flow, but you may need other tools for AP automation or tax compliance.</p>
      <p className="text-base text-white shadow-text pt-3">
        The real test is whether Cashflowfrog saves your team time and reduces errors. If you are spending hours
        each week updating spreadsheets, chasing down missing payments, or trying to explain why the cash
        forecast changed, Cashflowfrog’s automation and live dashboards are a direct fix. The platform is built
        for clarity: every figure can be traced down to the source transaction, and every scenario can be tested
        before you commit to a decision. For South Florida small businesses, the value is in getting a reliable,
        always-current cash view without adding staff or blowing past your budget on a
        months-long&nbsp;ERP&nbsp;rollout.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC’s role is to make sure Cashflowfrog fits your real-world environment. That means
        mapping your data, configuring rules and automations, and training your team to use the dashboard and
        reports. The goal is not just to install a tool, but to deliver a system that your team actually trusts
        and maintains, one that gives you time back and confidence in your decisions. If you want to see how
        Cashflowfrog works with your own numbers, the free trial is the fastest way to get a real answer.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-cashflowfrog-fit-flexibility-and-pricing-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Cashflowfrog: Fit, Flexibility, and Pricing Model
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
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
              <h2 id="how-to-judge-cashflowfrog-fit-flexibility-and-pricing-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Cashflowfrog: Fit, Flexibility, and Pricing Model
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
