import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faListCheck,
  faArrowsRotate,
  faBolt,
  faCoins,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function TransformsSection() {
  const points = [
    { icon: faListCheck, color: "text-[#C83803]", label: "One-Click Ad Fixes" },
    { icon: faArrowsRotate, color: "text-white", label: "Continuous Account Audits" },
    { icon: faBolt, color: "text-[#C83803]", label: "Real-Time Spend Alerts" },
    { icon: faCoins, color: "text-white", label: "Smart Budget Pacing" },
    { icon: faRocket, color: "text-[#C83803]", label: "Higher Campaign ROI" },
  ];
  const body = () => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Adzooma removes the pain of manual ad management by giving small teams one dashboard for all their Google,
        Facebook, and Microsoft Ads. The platform pulls every account into a single screen, so you do not have to jump
        between tabs or rely on disconnected spreadsheets. This means you spot wasted spend, performance drops, and
        optimization opportunities as they happen, not weeks later.</p>
      <blockquote cite="https://adzooma.com/in-house-marketers/" className="mt-3 border-l-4 border-white/60 pl-4 italic text-base text-white shadow-text">
        Adzooma pulls all your ad data into one easy dashboard, so you can see what&rsquo;s working &ndash; and what&rsquo;s
        wasting money.</blockquote>
      <p className="text-base text-white shadow-text pt-3">
        Instead of spending hours checking each platform, Adzooma&rsquo;s continuous monitoring flags problems like
        overspending, dead budgets, or outdated ads before they become costly. The system runs instant audits on your
        accounts and highlights errors, tracking issues, or disapprovals, so you can fix them in minutes. For a small
        team, this means less time spent chasing down issues and more time focused on growth.</p>
      <p className="text-base text-white shadow-text pt-3">
        Adzooma&rsquo;s automation does more than just alert you, it serves up one-click fixes for common problems. For
        example, if an ad is underperforming or a budget is being wasted, you get a ranked list of recommended actions.
        Each fix is prioritized by impact and ease, so you know where to focus first. Many adjustments, like pausing a
        poor ad or shifting budget to a top performer, can be applied directly from the dashboard. You do not have to
        log into each ad platform to make the change.</p>
      <p className="text-base text-white shadow-text pt-3">
        The tool also bridges the gap between different ad networks. Custom alerts notify your team by email or text the
        moment a channel&rsquo;s performance drops, so you can act fast. Adzooma&rsquo;s automation rules let you set up
        your own triggers for spend, clicks, or other metrics, and apply fixes or send notifications as soon as the
        threshold is crossed. This means you never miss a sudden spike in cost or a drop in conversions, even if you are
        not logged in.</p>
      <p className="text-base text-white shadow-text pt-3">
        <GlossaryLink slug="budget-pacing" className="text-[#0B162A] hover:underline">Budget pacing</GlossaryLink> and overspend alerts are built in. Adzooma tracks your spend in real time and can pause campaigns
        automatically when you hit your cap or when a keyword stops delivering results. This protects your budget from
        accidental overspending and makes sure every dollar is working as hard as possible. You can see at a glance
        where your money is going, and move budget to the ads and channels that are driving real results.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform also scans for hidden issues that drain budgets behind the scenes. It automatically identifies
        low-performing partner networks, missing ad extensions, or <GlossaryLink slug="negative-keywords" className="text-[#0B162A] hover:underline">negative
        keyword</GlossaryLink> conflicts that can quietly waste spend. Fixes are surfaced as clear, actionable steps,
        and you can apply many of them directly in Adzooma without switching platforms. This cuts out the guesswork and
        the risk of missing a setting that could cost you hundreds over a month.</p>
      <p className="text-base text-white shadow-text pt-3">
        Adzooma&rsquo;s opportunity engine uses AI to analyze your accounts and suggest improvements based on your own
        data. You decide which changes to apply, keeping you in control while still getting the benefit of
        machine-driven insight. The system can queue up multiple fixes and let you apply them all at once, saving even
        more time. For a small business, this is the difference between spending hours on routine checks and getting
        back to the work that matters.</p>
      <p className="text-base text-white shadow-text pt-3">
        Performance audits are run automatically and update as often as daily on higher-tier plans. The tool pulls live
        data from your accounts, scores your campaigns, and delivers a list of prioritized recommendations. This ongoing
        audit means you always know where you stand, and you never have to wait for a monthly review to catch problems
        or spot opportunities.</p>
      <p className="text-base text-white shadow-text pt-3">
        Managing multiple campaigns at scale is simpler with Adzooma. You can prioritize fixes by impact, roll out
        optimizations across accounts, and generate client-ready reports with your own branding. For agencies or teams
        running several accounts, this means you do not need to repeat the same work over and over, one fix can be
        applied across every client or campaign in minutes.</p>
      <p className="text-base text-white shadow-text pt-3">
        Adzooma&rsquo;s automation extends to creative and bidding as well. The platform can suggest negative keywords,
        pause underperforming ads, and adjust bidding caps automatically. This cuts out repetitive manual work and
        ensures you are not wasting spend on ads that are not converting. The system also highlights when ad frequency
        is too high or <GlossaryLink slug="ad-fatigue" className="text-[#0B162A] hover:underline">creative fatigue</GlossaryLink> is setting in, so you can refresh
        your ads before results drop.</p>
      <p className="text-base text-white shadow-text pt-3">
        <GlossaryLink slug="predictive-analytics" className="text-[#0B162A] hover:underline">Predictive analytics</GlossaryLink> is built into Adzooma&rsquo;s
        approach. The platform evaluates your campaigns using AI and surfaces optimization opportunities based on real
        performance data. This means you are not just reacting to what happened last month, you are making decisions
        based on where your campaigns are headed. For a small business, this kind of forward-looking insight is what
        lets you get ahead of the competition instead of always playing catch-up.</p>
      <p className="text-base text-white shadow-text pt-3">
        Reporting is also simplified. Adzooma generates easy-to-read performance reports that break down results by
        channel, campaign, and even individual ads. You can filter, customize, and brand these reports, making it easier
        to share progress with your team or clients. No more manual report-building or hunting for the right data across
        multiple platforms.</p>
      <p className="text-base text-white shadow-text pt-3">
        All of these features work together to take manual, repetitive work off your plate. With Adzooma, a small team
        can manage paid ads like a much larger operation, without adding staff or burning out the team. The biggest win
        is the time you get back: hours that used to go to admin and <GlossaryLink slug="troubleshooting" className="text-[#0B162A] hover:underline">troubleshooting</GlossaryLink> are now free for sales, strategy,
        or serving customers.</p>
      <p className="text-base text-white shadow-text pt-3">
        Adzooma&rsquo;s free plan gives you a way to try these features with no upfront cost. Higher-tier plans unlock
        more frequent audits, more active alerts, and advanced customization, so you can scale as your business grows.
        The platform is designed for small businesses and agencies, so you do not need to be a PPC expert to get value
        from it. Every step is built to save you time, cut out wasted spend, and help you grow with confidence.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-adzooma-removes-manual-work-from-ad-spend-optimization" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Adzooma removes manual work from Ad Spend Optimization
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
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
              <h2 id="how-adzooma-removes-manual-work-from-ad-spend-optimization-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Adzooma removes manual work from Ad Spend Optimization
              </h2>
              {body()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
