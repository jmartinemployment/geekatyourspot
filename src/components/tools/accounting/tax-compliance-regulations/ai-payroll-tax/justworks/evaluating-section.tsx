import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faCoins, faArrowsRotate, faMoneyBillWave, faLightbulb } from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Right-Sized Team Fit" },
    { icon: faCoins, color: "text-[#0B162A]", label: "Transparent Cost Model" },
    { icon: faArrowsRotate, color: "text-white", label: "Flexible Plan Scaling" },
    { icon: faMoneyBillWave, color: "text-[#0B162A]", label: "Fewer Surprise Fees" },
    { icon: faLightbulb, color: "text-white", label: "Clear ROI Impact" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Choosing Justworks for payroll tax and worker classification is a decision about risk and operational
        fit, not just features. The platform is built for small businesses that want to offload as much
        compliance work as possible, especially those with a mix of employees and contractors or teams that
        cross state lines. The first question to answer: does Justworks’ approach fit the way your business
        actually runs payroll and manages workers, or do you need more flexibility than its guardrails allow?</p>
      <p className="text-base text-white shadow-text pt-3">
        Justworks is designed for organizations that want to centralize payroll, benefits, compliance, and HR
        administration in one place. It is not a toolkit for businesses that want to build custom payroll
        workflows or run highly specialized pay schemes outside the norm. The platform’s rules and automation
        logic are locked to regulatory requirements and best practices, which means you trade some flexibility
        for a higher level of compliance assurance. If your business needs to handle unusual compensation
        structures, highly customized reporting, or edge-case tax scenarios, Justworks may not be the right fit.
        But for most small businesses in South Florida, especially those juggling W-2 and 1099 workers or hiring
        across multiple states, this structure is a strength, not a limit.</p>
      <p className="text-base text-white shadow-text pt-3">
        The pricing model for Justworks is transparent and straightforward. The published rate for the PEO Plus
        plan is $124 per month per employee, as listed on the Justworks pricing page. This fee covers payroll
        processing, multi-state compliance, benefits administration, tax filings, and HR support. There are no
        additional charges for core compliance features. Tax filings, W-2 and 1099 processing, and unemployment
        insurance administration are included. For businesses used to paying a la carte for each service or
        facing hidden fees from legacy providers, this simplicity is a clear advantage. You know what you will
        pay each month, and you can scale up or down as your team changes without renegotiating your agreement.</p>
      <p className="text-base text-white shadow-text pt-3">
        When evaluating fit, consider the following criteria:</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Does your team include both employees and contractors, or operate in multiple states? Justworks’ compliance guardrails and automation logic are built for exactly this complexity.</li>
        <li>Do you want to remove manual payroll calculations, tax filings, and compliance research from your week? The platform automates these tasks and provides audit-ready documentation.</li>
        <li>Are you looking for a single system that integrates with major accounting platforms and centralizes HR administration? Justworks connects directly to QuickBooks, Xero, NetSuite, and Sage Intacct, and brings payroll, benefits, and compliance into one dashboard.</li>
        <li>Do you need proactive compliance alerts and guided workflows, rather than custom scripting or open-ended configuration? Justworks is built for businesses that value certainty and want to avoid the risk of accidental non-compliance.</li>
        <li>Does your business require specialized pay structures, highly customized reporting, or unique workflows that fall outside standard payroll and HR operations? If so, confirm with Geek @ Your Spot LLC whether Justworks can support these needs before committing.</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        The real value of Justworks is not in its feature list, but in what it removes from your risk profile
        and your weekly workload. For small businesses without a dedicated HR or legal team, the platform’s
        automation and compliance monitoring mean fewer late nights chasing paperwork, fewer surprises during
        audits, and more time focused on growth. The bundled pricing model means you do not have to worry about
        add-on fees or negotiating separate contracts for each compliance or HR function. Everything is included
        in one rate, and support is available when you need it.</p>
      <p className="text-base text-white shadow-text pt-3">
        For South Florida businesses, the ability to handle multi-state payroll, worker classification, and
        local compliance in a single platform is a major advantage. The region’s workforce is fluid, with
        employees and contractors often working across city and state lines, and regulatory requirements that
        change frequently. Justworks’ approach (automation, built-in compliance guardrails, and integrated
        support) fits this environment. Geek @ Your Spot LLC’s role is to ensure the platform is configured to your
        specific needs, that your data and processes map cleanly, and that your team is trained to use the
        system confidently from day one.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, judge Justworks by how closely your business model matches its strengths: centralized
        payroll and compliance, simple pricing, and strong automation for multi-state, mixed-workforce teams. If
        you need a platform that lets you step away from manual compliance work and sleep easy knowing your
        payroll and worker classification are handled, Justworks is built for you. But if your needs are
        specialized, or you want the freedom to build custom automation, you may want to confirm fit before
        moving forward. Either way, the clarity and predictability of Justworks’ pricing and compliance model
        make it a strong candidate for small businesses looking to remove risk and complexity from payroll tax
        and worker classification.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-if-justworks-is-the-right-fit-and-what-its-pricing-model-means-for-small-teams" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge If Justworks Is the Right Fit and What Its Pricing Model Means for Small Teams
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
              <h2 id="how-to-judge-if-justworks-is-the-right-fit-and-what-its-pricing-model-means-for-small-teams-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge If Justworks Is the Right Fit and What Its Pricing Model Means for Small Teams
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
