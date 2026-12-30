import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faCoins,
  faArrowsRotate,
  faFilter,
  faCogs,
} from "@fortawesome/free-solid-svg-icons";

export default function ConfiguringSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "Exact Service-Area Radius" },
    { icon: faCoins, color: "text-white", label: "Fixed Spend Ceilings" },
    { icon: faArrowsRotate, color: "text-[#C83803]", label: "Asset Rotation Rules" },
    { icon: faFilter, color: "text-white", label: "Junk Query Exclusions" },
    { icon: faCogs, color: "text-[#C83803]", label: "Cross-Channel Thresholds" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Configuring Google Performance Max for precision lead acquisition means setting up the rules,
        automation logic, and controls that keep every dollar focused on high-intent local buyers. Google
        Performance Max is not a generic tool that runs on autopilot out of the box. Its value comes from how it is
        tailored to your geography, your audience, and your budget limits, especially when that budget is under $500
        a month. Geek @ Your Spot handles this setup so your campaigns run like a local expert is on duty 24/7,
        without the cost or overhead of an agency.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first step is setting the geographic boundaries that matter for a small business. Google Performance Max
        lets you define precise zip codes or small-radius areas so ads only show to people who can actually buy from
        you. This is not just a matter of picking a city or a county. The system can be configured to exclude
        out-of-area clicks and impressions, so the budget never leaks into regions you do not serve. Geek @ Your
        Spot handles the mapping and the audience targeting, using the controls built into Google Performance Max to
        lock down your service area. This is essential for micro-budgets, where even a handful of out-of-area clicks
        can wipe out a week’s spend.</p>
      <p className="text-base text-white shadow-text pt-3">
        Next comes the automation logic for budget pacing and bid strategy. Google Performance Max supports rules
        for daily, weekly, or campaign-total budgets. You can set a fixed spend for a specific promotion, a rolling
        cap for ongoing campaigns, or a tight daily ceiling so you never overspend. The platform’s campaign total
        budget feature, as seen in the Escentual.com case, allows for a set budget over a defined period, no more
        daily manual tweaks or surprises at the end of the month. Geek @ Your Spot configures these controls based
        on your real sales cycle, so the system spends efficiently and is ready to pause or shift spend if volume
        spikes or drops.</p>
      <p className="text-base text-white shadow-text pt-3">
        Google Performance Max’s asset mix-and-match engine is what keeps creative fresh and relevant. The platform
        takes in your approved headlines, descriptions, images, and calls to action, then automatically tests
        combinations to see which work best for the local audience. The configuration includes setting up the rules
        for when to rotate creative, how to pause underperforming ads, and how to flag ad fatigue before it costs
        you real money. Geek @ Your Spot sets up these automation rules so you never have to log in on a weekend to
        pause a failing ad, Google Performance Max does it for you, based on live performance data.</p>
      <p className="text-base text-white shadow-text pt-3">
        The keyword and intent targeting logic is another key area. Google Performance Max uses broad-match and
        smart bidding to find buyers who are actively planning their budgets or looking for cost-saving offers,
        catching people in the act of searching for what you sell. The configuration involves selecting and refining
        the right keyword pools, setting up exclusions to filter out junk queries, and tuning the bidding strategy
        to prioritize high-intent actions, not just cheap clicks. Geek @ Your Spot brings in its knowledge of local
        search behavior to make these settings work in your neighborhood, not just in theory.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses running across multiple channels, search, display, social, the platform’s automation logic
        extends to shifting budget between channels as conversion signals change. If local search spikes, Google
        Performance Max can move spend from social to search automatically, or vice versa. The configuration here is
        about mapping each channel’s role, setting thresholds for when to shift budget, and defining what counts as
        a conversion worth chasing. Geek @ Your Spot sets these rules so the system is always looking for the next
        best opportunity without burning through budget on low-value clicks.</p>
      <p className="text-base text-white shadow-text pt-3">
        Reporting and insights are also part of the configuration. Google Performance Max provides detailed
        reporting on what creative, keywords, and locations are driving results. The system can be set up to trigger
        alerts if spend is off track, if a campaign is underdelivering, or if a new high-performing audience
        emerges. Geek @ Your Spot tailors the dashboards and alerting so you see only what matters to your business,
        not a flood of irrelevant metrics.</p>
      <p className="text-base text-white shadow-text pt-3">
        Google Performance Max is a configuration-driven platform, not a developer tool. There is no <GlossaryLink slug="api" className="text-[#0B162A] hover:underline">API</GlossaryLink> or
        scripting layer for custom extensions in the evidence provided. All automation and logic are set through the
        platform’s own controls and rules. Geek @ Your Spot’s role is to translate your business needs into these
        settings, handle the initial mapping, and train your team on how to adjust them as your needs change. The
        result is a system that runs on its own, but is always tuned to your business, not a generic template.</p>
      <p className="text-base text-white shadow-text pt-3">
        In practical terms, this means that after Geek @ Your Spot configures Google Performance Max, you do not
        have to touch the system every day. The automation logic handles the routine, pausing bad ads, shifting
        budget, updating creative, and narrowing targeting, so you can focus on running your business. When you need
        to launch a new promotion, change your service area, or update your creative, the system is ready for those
        changes without weeks of setup or retraining.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in Miami-Dade, Broward, and West Palm Beach, this configuration-first approach is the
        difference between surviving on a micro-budget and burning through it with nothing to show. Google
        Performance Max is not a set-and-forget tool, but with the right setup from Geek @ Your Spot, it becomes a
        low-maintenance, high-impact part of your marketing toolkit, always on, always local, and always tuned to
        your real goals.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="what-gets-configured-in-google-performance-max-and-how-geek-your-spot-makes-it-work-for-local-small-teams" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What gets configured in Google Performance Max and how Geek @ Your Spot makes it work for local small teams
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="what-gets-configured-in-google-performance-max-and-how-geek-your-spot-makes-it-work-for-local-small-teams-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What gets configured in Google Performance Max and how Geek @ Your Spot makes it work for local small teams
              </h2>
              {body}
            </div>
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
          </div>
        </div>
      </section>
    </>
  );
}
