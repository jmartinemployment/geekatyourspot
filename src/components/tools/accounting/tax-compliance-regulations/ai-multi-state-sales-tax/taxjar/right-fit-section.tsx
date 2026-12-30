import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faSitemap,
  faScaleBalanced,
  faShieldHalved,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import Link from "next/link";
export default function RightFitSection() {
  const points = [
    { icon: faUsers, color: "text-[#C83803]", label: "Lean Finance Teams" },
    { icon: faSitemap, color: "text-white", label: "Multi-Channel Ecommerce" },
    { icon: faScaleBalanced, color: "text-[#C83803]", label: "Active Multi-State Nexus" },
    { icon: faShieldHalved, color: "text-white", label: "Automated Return Filing" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Setup Fit" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        TaxJar is designed for small and medium-sized businesses that sell across state lines and want to
        automate sales&nbsp;tax compliance&nbsp;as they grow.
        It is not limited by industry, e-commerce,&nbsp;SaaS,
        wholesale, and digital goods sellers all use it, but its value is highest for businesses that cross
        economic nexus thresholds before they have the staff or systems to keep up manually. If your team is
        struggling to track which states you owe tax in, or if you are spending hours each month reconciling
        marketplace sales and filing returns, TaxJar is a direct answer to those pain points.</p>
      <p className="text-base text-white shadow-text pt-3">
        The businesses that see the most benefit are those with multi-channel sales, selling on their own
        website, through Amazon, Etsy, Shopify, and other platforms at the same time. TaxJar’s integrations mean
        you do not have to manually combine sales data from each channel. The platform pulls transactions from
        all sources, applies the right tax rules for each state, and aggregates everything into one dashboard.
        This is especially critical for teams with limited accounting resources, where every hour spent on
        compliance is an hour not spent on growth.</p>
      <p className="text-base text-white shadow-text pt-3">
        TaxJar is also a fit for businesses that need to avoid double-paying tax on marketplace sales. With
        marketplace facilitator laws changing state by state, it is easy to make mistakes, remitting tax on
        sales where Amazon or Etsy already collected and paid it. TaxJar’s automation separates these
        transactions, so you only pay what you owe, and no more. This is not just a convenience; it directly
        protects margin and avoids costly corrections after the fact.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, TaxJar is not the right fit for every scenario. If your business operates only within Florida
        and does not cross state lines, the complexity TaxJar solves is not present. If you have a dedicated tax
        department or already use a global tax engine with broader international coverage, TaxJar may duplicate
        what you have. It is also not a substitute for legal advice or for handling payroll tax, property tax,
        or other non-sales-tax obligations. For businesses with highly customized workflows or <GlossaryLink slug="legacy-systems">legacy systems</GlossaryLink> that cannot integrate with TaxJar’s&nbsp;API&nbsp;or partner
        platforms, implementation may be more complex and require additional technical resources.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams in West Palm Beach, Broward, or Miami-Dade who are unsure if they need TaxJar, the next step
        is to look at your sales data: Are you approaching $100,000 or 200 transactions in any state outside
        Florida? Are you selling through multiple channels and struggling to keep up with state-by-state rules?
        Are you spending more time on compliance than on growing your business? If the answer to any of these is
        yes, TaxJar is worth considering. The platform offers a free trial, so you can see how it fits your
        workflow before committing. It is designed to automate the pieces that slow you down, data aggregation,
        threshold tracking, rate calculation, and filing, so your team can focus on sales, not spreadsheets.</p>
      <p className="text-base text-white shadow-text pt-3">
        For those who decide to move forward, the process is not just about buying software. Geek @ Your Spot LLC
        handles the rollout, mapping your sales data, configuring the right rules, and connecting your sales
        channels. This ensures TaxJar fits your specific environment and that your team is trained to use it.
        The goal is not to add more work or complexity, but to remove it, so you can keep selling, expand into
        new states, and stay compliant without hiring a tax specialist.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your business is at the point where manual tracking is breaking down, returns are getting missed, or
        you are worried about triggering an audit, TaxJar is a practical next step. It is not for everyone, but
        for small and mid-sized businesses moving into multi-state sales, it is a focused solution to a very
        specific, and very costly, problem.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-accounting-ai-multi-state-sales-tax-taxjar-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Do you sell to customers outside Florida?</li>
        <li>Where do you sell: your own website, online marketplaces (which ones), or in person?</li>
        <li>Are you registered to collect sales tax in any other state?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-accounting-tax-compliance-regulations-ai-multi-state-sales-tax-taxjar-xlink-blog${idSuffix}`} href="/blog/accounting/tax-compliance-regulations/multi-state-sales-tax-nexus-what-south-florida-need-to-know-and-fix-before-expanding" className="text-[#C83803] hover:underline">Sales Tax Nexus Before You Expand</Link> explains where TaxJar’s dashboards earn their keep and where they stop: they surface double-counted marketplace sales and track thresholds across every channel, but only as accurately as the imported data, and with TaxJar you typically answer state notices yourself unless you add a managed service. It also lays out the Texas, New York and California thresholds as published on October 20, 2026, the figures your dashboard has to be measured against. The step-by-step rollout in our <Link id={`tools-accounting-tax-compliance-regulations-ai-multi-state-sales-tax-taxjar-xlink-pillar${idSuffix}`} href="/use-cases/accounting/tax-compliance-regulations/ai-multi-state-sales-tax" className="text-[#C83803] hover:underline">AI Multi-State Sales Tax</Link> guide covers the data assessment that has to come before those dashboards mean anything.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="is-taxjar-the-right-fit-who-benefits-who-doesn-t-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Is TaxJar the Right Fit? Who Benefits, Who Doesn’t, and What to Do Next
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
              <h2 id="is-taxjar-the-right-fit-who-benefits-who-doesn-t-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Is TaxJar the Right Fit? Who Benefits, Who Doesn’t, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
