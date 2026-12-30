import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoins,
  faScaleBalanced,
  faListCheck,
  faGaugeHigh,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faCoins, color: "text-white", label: "Credit & Plan Structure" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "Publishing Cadence Fit" },
    { icon: faListCheck, color: "text-white", label: "Brief Quality Benchmarks" },
    { icon: faGaugeHigh, color: "text-[#0B162A]", label: "Editorial Team Capacity" },
    { icon: faChartLine, color: "text-white", label: "Long-Term SEO ROI" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Choosing MarketMuse starts with knowing what the platform actually does for a team your size.
        MarketMuse is not a generic AI writing tool and does not manage your content like a CMS. It is a
        decision engine for content strategy, built to identify what you should write, update, or retire, and
        to show you exactly where your site has real authority or untapped opportunity. The right fit is a
        team that creates content to drive business, marketers, SEOs, editors, and managers who need to know
        what will move the needle, not just what is possible to write.</p>
      <p className="text-base text-white shadow-text pt-3">
        You should judge MarketMuse on how well its personalized metrics and planning logic map to your
        real-world constraints. For a small business, the most important questions are: Does it save you time
        by automating research and planning? Does it give you a clear, prioritized list of what to create or
        optimize, based on your actual site and not some industry average? And does it surface opportunities
        you would not have found on your own, especially in a market crowded with bigger players?</p>
      <p className="text-base text-white shadow-text pt-3">
        MarketMuse is strongest when your team is stuck in manual research, lost in spreadsheets, or chasing
        keywords that never pay off. If your content process is already highly automated and deeply integrated
        with other platforms, or if you need a tool that writes and publishes content directly, MarketMuse is
        not the right fit. It is not a one-click publishing system and does not handle workflow automation
        across multiple systems. It excels at giving you the data and guidance to make better content
        decisions, what to write, where to update, and which gaps to target for the highest return.</p>
      <p className="text-base text-white shadow-text pt-3">
        On pricing, MarketMuse does not publish its rates or tiers openly. The platform is built for teams
        that need more than a free keyword tool but do not want the overhead of a full enterprise content
        suite. Packages are structured around the volume of content you manage and the level of planning and
        research you need. For a small team, the main value is in the hours saved on research and the lift in
        content performance from following a data-backed plan. You will need to book a demo to get a real
        quote, but the key is to weigh the cost against what you are losing now, wasted time, missed
        opportunities, and content that never ranks or converts.</p>
      <p className="text-base text-white shadow-text pt-3">
        When judging MarketMuse, do not compare it to generic AI writing assistants or bulk content
        generators. The platform is not about volume; it is about precision. MarketMuse’s real differentiator
        is its use of proprietary data and AI to calculate your site’s unique difficulty and authority scores,
        not industry averages. This means the recommendations are specific to your business, not a copy of
        what works for someone else. For small businesses in Miami-Dade, Broward, and West Palm Beach
        counties, the fit comes down to whether you need a system that tells you what to do next, and whether
        you are ready to follow a plan built on your data, not on hunches.</p>
      <p className="text-base text-white shadow-text pt-3">
        A buyer should also consider the support and configuration needed to make MarketMuse work. The
        platform is not plug-and-play out of the box for every business. Geek @ Your Spot LLC’s implementation
        closes the gap by handling the initial mapping, setup, and training, making sure the platform’s logic
        matches your actual content goals and resource limits. Without that, even the best tool can stall.
        With it, you get a repeatable system that returns hours to your week and makes every content decision
        easier and more reliable.</p>
      <p className="text-base text-white shadow-text pt-3">
        In short, judge MarketMuse on whether it replaces manual, error-prone planning with a system that fits
        your workflow, your data, and your market. If you need a content strategy engine that tells you what
        to do next, based on evidence from your own site and your real competitors, MarketMuse is a strong
        fit. If you want a do-it-all content platform or a tool that writes and publishes for you, it is not.
        The right buyer is ready to invest in a plan that is built on their own numbers, not on guesswork or
        generic advice.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-marketmuse-on-fit-and-on-its-pricing-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge MarketMuse on Fit and on Its Pricing Model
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
              <h2 id="how-to-judge-marketmuse-on-fit-and-on-its-pricing-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge MarketMuse on Fit and on Its Pricing Model
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
