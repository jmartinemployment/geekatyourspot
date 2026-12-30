import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoins,
  faMagnifyingGlass,
  faPlug,
  faShieldHalved,
  faGaugeHigh,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {

  const points = [
    { icon: faCoins, color: "text-white", label: "Transparent Credit Pricing" },
    { icon: faMagnifyingGlass, color: "text-[#0B162A]", label: "Match Rate Accuracy" },
    { icon: faPlug, color: "text-white", label: "Native CRM Integrations" },
    { icon: faShieldHalved, color: "text-[#0B162A]", label: "Privacy & Compliance" },
    { icon: faGaugeHigh, color: "text-white", label: "Measurable Pipeline ROI" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Deciding if Apollo is the right fit for your small business is not about chasing the biggest feature
        list. The real test is whether Apollo can deliver more qualified leads, less manual work, and a
        pipeline that actually moves, without breaking your budget or overwhelming your team. Here’s how to
        judge Apollo for fit and pricing, based on what matters for a business in Miami-Dade, Broward, or West
        Palm Beach trying to build a lead capture pipeline.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with your sales process. Apollo works best for teams that want to stop guessing and start
        working from data. If your team spends hours every week chasing cold contacts, cleaning up
        spreadsheets, or waiting on inbound leads that never convert, Apollo’s automated enrichment and
        scoring can remove most of that wasted effort. The platform is designed for companies that want to
        move fast: it identifies website visitors, enriches their profiles, scores them against your best
        customer criteria, and routes them to the right person, all with minimal manual input. If you have a
        small sales team or limited admin support, Apollo’s automation is a real lever for saving time and
        focusing on what counts.</p>
      <p className="text-base text-white shadow-text pt-3">
        Data coverage is another key point. Apollo’s database covers over 240 million contacts and 30 million
        companies, with 65+ filters for location, industry, company size, and job title. For a local business,
        this means you can target only prospects in your service area and avoid wasting cycles on
        out-of-market leads. The platform’s enrichment engine fills in missing data points and keeps records
        fresh, so your team is not working from stale or incomplete information. If your current process
        relies on manual Google searches or lists bought online, Apollo’s verified data and regular updates
        are a clear upgrade.</p>
      <p className="text-base text-white shadow-text pt-3">
        Lead scoring&nbsp;in Apollo is built for small teams
        who need to prioritize. The AI-powered scoring model ranks every new lead based on your own criteria,
        recent activity, ICP fit, engagement, and more. This means your reps spend their day on the prospects
        most likely to convert, not on dead ends. The system gets smarter as your data grows, so the scoring
        adapts to your real sales outcomes. If your team is drowning in unqualified leads or missing the best
        ones because they are buried in the noise, Apollo’s scoring is a strong fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        Integration is a deciding factor. Apollo connects natively with major CRMs like Salesforce and
        HubSpot, syncing data in real time or on a schedule. If you already run on one of these platforms,
        Apollo fits right in and keeps your records up to date. For teams using other tools,
        Apollo’s&nbsp;API&nbsp;and integration marketplace make it
        possible to connect with most modern stacks, but some custom setup may be needed. If your business
        relies on manual data entry or disconnected systems, Apollo’s integrations can cut out double work and
        reduce errors.</p>
      <p className="text-base text-white shadow-text pt-3">
        As of October 20, 2026, Apollo offers a free plan, and its&nbsp;<a id={`tools-marketing-lead-scoring-apollo-evaluating-pricing-source${idSuffix}`} href="https://www.apollo.io/pricing" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">pricing</a>&nbsp;lists Basic at $49
        per user per month billed annually and Professional at $79 per user per month. What matters for fit is how Apollo’s model matches your usage. Most small businesses
        see value when the cost of the platform is less than what they spend today on lost time, bad data, and
        missed deals. The platform is used by over 600,000 companies, including small teams, which signals
        that it is accessible to businesses without enterprise budgets. You can sign up for a free trial to
        test the fit before committing. If your team is small and your budget is tight, focus on what you
        actually need, lead enrichment, scoring, and routing, rather than paying for features you will not
        use.</p>
      <p className="text-base text-white shadow-text pt-3">
        Apollo’s fit is also about the learning curve. The platform is built to be usable by non-technical
        teams, with most configuration handled through point-and-click interfaces. If your team is used to
        spreadsheets and manual workflows, there will be an adjustment, but the payoff is less busywork and
        more real conversations. Geek @ Your Spot LLC helps here by handling the setup, training your team, and
        making sure the platform is tuned to your workflow, not just left at default settings.</p>
      <p className="text-base text-white shadow-text pt-3">
        Here’s a short checklist to judge Apollo’s fit:</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Does your team spend more time finding leads than selling?</li>
        <li>Are you missing out on website visitors who never fill out a form?</li>
        <li>Is your current data incomplete, out-of-date, or hard to use?</li>
        <li>Would instant&nbsp;lead scoring&nbsp;and routing save your team hours every week?</li>
        <li>Do you need to sync data with Salesforce, HubSpot, or another&nbsp;CRM?</li>
        <li>Is your sales process local, and do you need to filter by geography or industry?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        If you answered yes to most of these, Apollo is a strong fit. If you rely on a heavily custom stack or
        need features not covered by Apollo’s core offering, you may face more setup work or find another tool
        is a better match. For most small businesses in South Florida, Apollo covers the essentials: verified
        data, automated enrichment, AI-powered scoring, and fast routing, all in a package that works for
        teams without big IT resources.</p>
      <p className="text-base text-white shadow-text pt-3">
        When it comes to cost, the right question is not just what you pay per month, but what you get back in
        saved time, fewer errors, and more deals closed. Geek @ Your Spot LLC’s approach is to start with your
        business goals, run a pilot, and measure the impact, so you see the value before you commit. With
        Apollo, the fit is in the results: if your pipeline gets fuller, your team spends less time on
        busywork, and your sales cycle shortens, the platform is earning its keep.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-if-apollo-fits-your-business-and-budget" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge If Apollo Fits Your Business and Budget
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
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
              <h2 id="how-to-judge-if-apollo-fits-your-business-and-budget-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge If Apollo Fits Your Business and Budget
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
