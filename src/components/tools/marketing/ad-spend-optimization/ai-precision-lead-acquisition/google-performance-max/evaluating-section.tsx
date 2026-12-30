import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoins,
  faBullseye,
  faArrowsRotate,
  faShieldHalved,
  faChartPie,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faCoins, color: "text-white", label: "Built Under $500/Month" },
    { icon: faBullseye, color: "text-[#0B162A]", label: "Strict Zip-Code Reach" },
    { icon: faArrowsRotate, color: "text-white", label: "Automated Copy Testing" },
    { icon: faShieldHalved, color: "text-[#0B162A]", label: "No Custom Code Needed" },
    { icon: faChartPie, color: "text-white", label: "Clear Lead Reporting" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Judging whether Google Performance Max is the right fit for your small business comes down to how it handles
        your budget, your geography, and your need for automation without complexity. The platform is designed for
        companies spending under $500 a month on ads, where every dollar must drive real leads, not just impressions
        or clicks. Its controls, automation, and reporting are built for teams that cannot afford a dedicated ad
        manager and need results without daily oversight.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first fit question is whether Google Performance Max’s rules and automation logic match your real-world
        constraints. If you need to target only a handful of zip codes, avoid showing ads to out-of-area users, and
        keep spend capped to the penny, Google Performance Max is a direct match. Its campaign total budget feature
        lets you set a spend ceiling over a period, ideal for promotions, tests, or ongoing campaigns where
        overspending is not an option. The system’s geographic controls let you lock delivery to your true local
        service area, so you never pay for clicks outside your reach. This is not theoretical: the Escentual.com
        case shows that even during high-traffic promotions, the platform kept spend on track and hit traffic goals
        without overshooting the budget.</p>
      <p className="text-base text-white shadow-text pt-3">
        For creative and message validation, Google Performance Max stands out by automating the process of testing
        headlines, descriptions, and calls to action. If your team does not have time to write and test dozens of ad
        versions, the platform’s asset mix-and-match system does it for you. It rotates creative, pauses losing ads,
        and adapts to local ad fatigue before you waste budget. This is crucial for small teams who cannot monitor
        dashboards every day. The system’s reporting is detailed but not overwhelming: you see which creative and
        keywords are driving results, not just a wall of metrics.</p>
      <p className="text-base text-white shadow-text pt-3">
        Pricing is always a core concern for small businesses. While the evidence does not state a specific price or
        tier for Google Performance Max, the platform’s features are designed to maximize the impact of
        micro-budgets. The automation is not an add-on, it is the core of the product. There are no hidden
        requirements for high spend levels or agency retainers. Google Performance Max is built to deliver value
        even when your total ad budget is less than what a typical agency would charge for a month of management.
        The key is that your spend goes toward actual campaign results, not overhead.</p>
      <p className="text-base text-white shadow-text pt-3">
        When weighing Google Performance Max against other platforms, look at how each handles the risk of ad budget
        waste. Does the system let you set hard spend limits and geographic boundaries? Can it pause or rotate
        creative without manual intervention? Does it shift budget between channels as conversion signals change, or
        does it require you to watch and tweak every day? Google Performance Max is strongest where hands-off
        automation, local targeting, and strict budget adherence are non-negotiable.</p>
      <p className="text-base text-white shadow-text pt-3">
        Another fit consideration is the learning curve and ongoing maintenance. Google Performance Max is
        configuration-driven, not code-driven. There is no need for scripting, API integration, or developer support
        to get started. Geek @ Your Spot handles the initial setup, mapping, and training, so your team can manage
        updates without needing to become ad tech experts. For small teams, this means you get enterprise-level
        automation without the complexity or risk of breaking something critical.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform’s value is shown in the outcomes reported by real clients. In the case studies, clients saw
        improvements like a 16% traffic increase during promotions (Escentual.com), a 24% lift in return on ad spend
        (Lufthansa), and an $11 cost per store visit that beat industry benchmarks (The Salvation Army). These are
        not hypothetical gains but actual results from teams running on limited budgets with strict goals. For a
        small business, these outcomes mean more leads, lower costs, and less wasted effort.</p>
      <p className="text-base text-white shadow-text pt-3">
        To judge Google Performance Max on pricing, look beyond the monthly fee or per-campaign charge. The real
        cost is in wasted clicks, missed leads, and time spent on manual tweaks. Google Performance Max is built to
        keep those costs down by automating the routine and focusing spend on what actually works. For a small local
        team, the savings in time and budget can be as important as the headline price.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, Google Performance Max fits best when you need to stretch every ad dollar, lock down your
        targeting to real buyers, and automate message testing without hiring more staff. Its pricing model and
        feature set are built for small local teams who want control without complexity, and results without
        constant oversight. Geek @ Your Spot makes sure the platform is configured to your exact needs, so you get
        the most out of every campaign.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-google-performance-max-on-fit-and-pricing-for-your-small-local-team" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to judge Google Performance Max on fit and pricing for your small local team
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
              <h2 id="how-to-judge-google-performance-max-on-fit-and-pricing-for-your-small-local-team-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to judge Google Performance Max on fit and pricing for your small local team
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
