import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faFileInvoiceDollar, faScaleBalanced, faChartPie, faRocket } from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Growing SMB Fit" },
    { icon: faFileInvoiceDollar, color: "text-[#0B162A]", label: "Tiered Plan Pricing" },
    { icon: faScaleBalanced, color: "text-white", label: "FP&A Depth vs. Cost" },
    { icon: faChartPie, color: "text-[#0B162A]", label: "Board-Ready Reporting" },
    { icon: faRocket, color: "text-white", label: "Scales With Complexity" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Judging whether Jirav fits your business starts with how it handles the real pain points of small teams
        in South Florida: limited staff, variable revenue, and a patchwork of legacy systems. Jirav is built for
        companies that need to move away from manual processes and toward automated, driver-based planning,
        without hiring an in-house FP&amp;A specialist or building custom integrations. The platform’s design is
        config-driven, not code-driven, and that matters for small businesses that want to go live quickly and
        adapt as they grow.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first fit question is about data flow. If your team still relies on spreadsheets, desktop
        accounting, and email to track accounts receivable, payables, and payroll, Jirav’s native integrations
        let you connect these sources directly. This means you do not have to overhaul your whole tech stack to
        get started. Geek @ Your Spot LLC configures the connections, maps your data, and ensures the logic matches
        your real-world process. For teams already using QuickBooks, NetSuite, Sage Intacct, ADP, or Salesforce,
        Jirav’s pre-built integrations keep the setup time short and the risk low. If your environment is more
        complex, the mapping and configuration process is still faster than a
        traditional&nbsp;ERP&nbsp;rollout,
        and there is no need for custom development.</p>
      <p className="text-base text-white shadow-text pt-3">
        Another factor is how Jirav handles team collaboration and access. In a small business, you want
        department heads, owners, and finance leads to see the same numbers, but with the right level of
        control. Jirav’s role-based permissions mean you can let managers update their own forecasts while
        keeping sensitive data protected. This is not just a technical feature, it is about letting your team
        work together in one place, with Geek @ Your Spot LLC setting up the rules so you avoid the confusion and
        delays that come from chasing down spreadsheet edits.</p>
      <p className="text-base text-white shadow-text pt-3">
        When considering the pricing model, Jirav does not publish a universal price on its public pages.
        Instead, the platform’s value shows in how it replaces manual work, reduces errors, and returns hours to
        your team. The cost is tied to the scope of what you automate, how many systems you connect, how many
        users need access, and the complexity of your forecasting. For small businesses, the real savings show
        up as fewer hours spent on data entry, faster close cycles, and the ability to run what-if scenarios
        without hiring more staff. Geek @ Your Spot LLC helps you scope what you need and avoid overbuying features
        you will not use.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit also depends on how your business plans to grow. If you expect to add new product lines, locations,
        or staff, Jirav’s model supports rolling forecasts and scenario planning that adapt as your business
        changes. You do not need to rebuild your budget model every time your business shifts. Geek @ Your Spot LLC
        configures templates and rules that scale with you, so you can focus on growth instead of
        {" "}<GlossaryLink slug="troubleshooting" className="text-[#0B162A] hover:underline">troubleshooting</GlossaryLink> broken spreadsheets.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>You need to automate&nbsp;cash flow forecasting&nbsp;and AI resource planning, but cannot afford a full&nbsp;ERP&nbsp;deployment.</li>
        <li>Your team is losing hours to manual data entry and spreadsheet reconciliation.</li>
        <li>You want to run what-if scenarios and rolling forecasts without rebuilding your model each time.</li>
        <li>You use QuickBooks, NetSuite, Sage Intacct, ADP, Paychex, Salesforce, or HubSpot and want live data in your forecasts.</li>
        <li>You need to control who can edit, view, or comment on budgets and forecasts.</li>
        <li>You want to avoid custom code, long implementation timelines, and high consulting bills.</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        If these points describe your situation, Jirav fits. If you need highly customized workflows, deep
        vertical-specific modules, or open APIs for developer-led automation, Jirav’s config-driven approach may
        not be the right fit. The platform is strongest where small businesses need to automate the basics, keep
        everyone working from the same live data, and adapt quickly as the business changes.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC’s role is to make sure you get the right fit. They scope your needs, configure the
        platform, and keep it tuned as your business evolves. You avoid the trap of buying a tool that is too
        complex to use or too basic to deliver value. Instead, you get a system that replaces manual work with
        automation, lets your team focus on decisions, and grows as you do.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-evaluate-jirav-for-fit-and-pricing-in-a-small-business-environment" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Evaluate Jirav for Fit and Pricing in a Small Business Environment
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
              <h2 id="how-to-evaluate-jirav-for-fit-and-pricing-in-a-small-business-environment-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Evaluate Jirav for Fit and Pricing in a Small Business Environment
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
