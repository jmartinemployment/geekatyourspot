import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faClipboardCheck,
  faLayerGroup,
  faRoute,
  faCalendarCheck,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";

export default function PreparingSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "Define Clear Outcomes" },
    { icon: faClipboardCheck, color: "text-white", label: "Audit Data Quality" },
    { icon: faLayerGroup, color: "text-[#BF5934]", label: "Map Right-Fit Stack" },
    { icon: faRoute, color: "text-[#C83803]", label: "Low-Risk Parallel Pilot" },
    { icon: faCalendarCheck, color: "text-white", label: "30-Day Results Check" },
    { icon: faArrowTrendUp, color: "text-[#BF5934]", label: "Continuous Scaling Review" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        If you are ready to move past manual&nbsp;cash flow
        forecasting&nbsp;and want to know what a real, successful AI Resource Planning
        rollout looks like, here is what comes next. The path is not just buying software and hoping for the
        best. It is a sequence of steps that set you up for results you can see and measure, starting with the
        first conversation.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with a clear business objective. This step is not about technology. It is about naming the real
        pain you want to solve: closing the books faster, reducing errors, seeing cash flow in real time, or
        freeing up hours every week. Get concrete. The more specific your goal, the easier it is to measure if
        the system is working. Geek @ Your Spot LLC starts every project with this kind of goal-setting, so the work
        stays focused and the result is something you can point to, not just a new login.</p>
      <p className="text-base text-white shadow-text pt-3">
        Next comes your&nbsp;data quality&nbsp;assessment. This
        is where most projects either build momentum or run aground. Expect a structured review of your current
        data, how complete it is, where it lives, how up-to-date it is, and who touches it. If your books are
        behind or full of one-off fixes, this is the time to clean them up. Partner tools like Jirav, Take the
        Helm, and Cashflowfrog are only as good as the numbers they pull in. A week spent getting your
        accounting data right is worth a month of smoother forecasting later.</p>
      <p className="text-base text-white shadow-text pt-3">
        With clean data, the next step is selecting the right architecture and tools. This is not a catalog
        exercise. It is about mapping your workflow and choosing the pieces that fit. If your business runs on
        QuickBooks and you are outgrowing it, the move might be to its Advanced features, not a whole
        new&nbsp;ERP. If you need consolidated reporting or multi-entity
        KPIs, Fathom becomes essential. If your pain is in cash timing and visual runway planning, Take the
        Helm’s drag-and-drop ledger or Cashflowfrog’s real-time dashboards give you instant clarity without
        rekeying numbers. The right tool is not the one with the longest feature list; it is the one that solves
        your specific friction, works with your existing stack, and does not bury you in training or overhead.</p>
      <p className="text-base text-white shadow-text pt-3">
        The pilot rollout is where it all comes together. This is not “big bang” IT, it is a measured, low-risk
        rollout for a slice of your business. You pick a department, a location, or a set of workflows and run
        the new process in parallel with the old for a few weeks. You look for gaps, run smoke tests, and see if
        the numbers match up. You adjust as you go. The goal is not perfection out of the gate; it is a working,
        real-world test that proves the value and catches problems before they scale. This is also where you
        start to see the true impact on your team, who saves time, who needs new training, and where the next
        bottlenecks are likely to show up.</p>
      <p className="text-base text-white shadow-text pt-3">
        By the time you move to a full rollout, you should expect to see results within the first month: faster
        close times, fewer errors, and real-time visibility into your cash flow and resource needs. If the
        system is not delivering on these within 30 days, something is off, either in the data, the design, or
        the way the team is using it. At this stage, the right consultancy does not disappear; they stay close,
        watching for glitches and tuning the system to your actual workflow.</p>
      <p className="text-base text-white shadow-text pt-3">
        The last step is continuous review, because your business is going to keep changing. The best
        AI Resource Planning setups do not freeze in place. They update as you add new lines,
        locations, or staff. The right tools (Jirav, Fathom, QuickBooks) evolve with you, not against you. You
        should be able to expect that as you grow, your forecasting, dashboards, and controls grow too, without
        a costly re-implementation every year.</p>
      <p className="text-base text-white shadow-text pt-3">
        By the end of this process, you should have a system that gives you a live, reliable picture of your
        cash, your resource needs, and your business health at a glance. That is the benchmark you should hold
        anyone to, nothing less. When you are ready, the next real step is a structured, no-risk conversation
        about where you are and what you want to fix. From there, every step is about building toward the result
        you set at the start: more time, more accuracy, and more control over your cash and your business.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`use-cases-accounting-ai-resource-planning-preparing-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How many hours a week are you or your main bookkeeper spending manually pulling data from banking portals just to build a baseline cash flow forecast?</li>
        <li>When a vendor drops a surprise bill or an invoice discrepancy occurs, how many different emails, text messages, or physical folders do you have to search through to audit what actually happened?</li>
        <li>Are you running your bookkeeping on a cash or accrual basis, and how long does it take you to officially &#39;close the books&#39; at the end of the month?</li>
        <li>Once a client signs a contract or makes a purchase, what manual steps are required to get that data into your billing system so an invoice actually goes out?</li>
        <li>How often do your sales or service reps pitch to, or work with, a client without knowing they have an outstanding past-due balance?</li>
        <li>How do you currently track your true profit margins or lifetime value (LTV) across your different clients or service lines?</li>
        <li>How do you connect your marketing campaign expenses directly back to your actual ledger profit margins, rather than just looking at clicks or leads?</li>
        <li>Are your customer acquisition costs and lead pipelines stored in a tool that can talk natively to your accounting system?</li>
        <li>When a customer calls with a billing question or an account dispute, how long does it take your support staff to look up their complete transaction history?</li>
        <li>What happens when a client&#39;s core contact information changes? Do you have to update it manually in your operations tools and your invoicing software separately?</li>
        <li>What are the absolute non-negotiable applications or legacy tools that this new system must connect with seamlessly on day one?</li>
        <li>Who on your current team has the bandwidth to own the data migration and training phase, without letting daily operations slip?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Before you weigh those tools against each other, read what their vendors actually publish and where the evidence runs out. Our post <Link id={`use-cases-accounting-cash-flow-forecasting-ai-resource-planning-xlink-blog${idSuffix}`} href="/blog/accounting/cash-flow-forecasting/intelligent-resource-planning-for-small-businesses-how-to-fix-cash-flow-headaches-in-south-florida" className="text-[#C83803] hover:underline">AI Resource Planning for Cash Flow</Link> goes through Jirav’s case studies on driver-based budgets and rolling forecasts, Take the Helm’s use of historical payment data to predict when cash actually clears, Cashflowfrog’s grading of customers by payment speed, Fathom’s consolidated KPI dashboards, and the ERP-lite features QuickBooks Online Advanced adds for a business that has outgrown its books. It then states plainly what none of that proves: no platform fixes a forecast built on unreconciled books, and the business still has to decide what to do when the numbers move.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="what-to-do-next-setting-expectations-for-a-successful-rollout" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What to Do Next: Setting Expectations for a Successful Rollout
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
              <h2 id="what-to-do-next-setting-expectations-for-a-successful-rollout-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What to Do Next: Setting Expectations for a Successful Rollout
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
