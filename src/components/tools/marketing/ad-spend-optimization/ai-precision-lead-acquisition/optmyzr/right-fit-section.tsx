import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faGears,
  faClock,
  faShieldHalved,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Built For Lean Teams" },
    { icon: faGears, color: "text-white", label: "Custom Rule Ownership" },
    { icon: faClock, color: "text-[#C83803]", label: "Reclaim Weekly Hours" },
    { icon: faShieldHalved, color: "text-white", label: "Guardrails Against Waste" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Local Setup" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Optmyzr is best suited for small businesses and agencies that want to automate ad spend optimization without
        losing control over their strategy. It works for teams that run campaigns across Google, Microsoft, Meta,
        LinkedIn, and Amazon, but do not have the resources to code their own scripts or monitor every account manually.
        If your business is in Miami-Dade, Broward, or Palm Beach, and you are tired of firefighting wasted spend or
        broken landing pages, Optmyzr is built for you.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform is a strong fit for teams that want to set their own rules, like pausing keywords that cross a spend
        threshold, or reallocating budget when a campaign outperforms, but do not want to rely on a generic,
        one-size-fits-all AI. Optmyzr&rsquo;s Rule Engine, Enhanced Scripts, and cross-platform reporting let you
        automate what matters most: catching non-converting keywords before they drain your budget, monitoring for 404
        errors, and surfacing negative keyword opportunities (<a id={`tools-marketing-ai-precision-lead-acquisition-optmyzr-right-fit-source-landing-pages${idSuffix}`} href="https://www.optmyzr.com/blog/are-your-adwords-ads-losing-money-on-bad-landing-pages/" target="_blank" rel="noopener noreferrer" className="text-[#C83803] hover:underline">Optmyzr</a>,
        as of Oct 24, 2026). You get to decide what triggers an action, how aggressive the automation is, and whether
        changes are applied automatically or require your review.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams that are already stretched thin, the time savings are real. Blue Yarn Media, for example, saved over
        240 hours per client per year, freeing up weeks of work that used to go into manual checks and reporting (<a id={`tools-marketing-ai-precision-lead-acquisition-optmyzr-right-fit-source-ai-info-page${idSuffix}`} href="https://www.optmyzr.com/ai-info-page/" target="_blank" rel="noopener noreferrer" className="text-[#C83803] hover:underline">Optmyzr</a>,
        as of Oct 24, 2026). Agencies like Epurple have seen 25% reductions in cost per acquisition, not by spending
        more, but by using smarter automations to cut waste (<a id={`tools-marketing-ai-precision-lead-acquisition-optmyzr-right-fit-source-epurple${idSuffix}`} href="https://www.optmyzr.com/case-studies/epurple/" target="_blank" rel="noopener noreferrer" className="text-[#C83803] hover:underline">Optmyzr</a>,
        as of Oct 24, 2026). These outcomes show that Optmyzr is not just a reporting tool, it is a way to reclaim time
        and budget that would otherwise be lost to inefficient processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        Optmyzr is not a fit for businesses that want to set up their campaigns once and never look at them again. The
        platform gives you the tools to automate, but it expects you to set the rules, check the alerts, and adjust your
        strategy as the market shifts. If you are looking for a service that runs everything end-to-end with no
        oversight, or if your campaigns are so simple that basic native automation covers all your needs, Optmyzr may
        offer more control than you need.</p>
      <p className="text-base text-white shadow-text pt-3">
        It is also not a substitute for creative thinking, business judgment, or compliance review. Optmyzr automates
        the mechanics: pausing, bidding, reporting, and alerting. It does not write your ad copy, design your landing
        pages, or decide your business goals. If you want a platform that does all of that, or if your industry requires
        deep compliance checks that cannot be codified into rules, you will need to supplement Optmyzr with other tools
        or processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        The next step for teams considering Optmyzr is to map out where manual work is costing them the most. Start with
        the pain points: Are you losing money to ads that never convert? Are you missing broken URLs or overspending when
        demand drops? Once you know where the gaps are, Optmyzr&rsquo;s automation can be configured to close them. The
        platform plugs directly into your ad accounts, so you do not need to migrate data or rebuild your campaigns from
        scratch. Instead, you set up your rules, connect your reporting, and let the system run in the background,
        catching problems and surfacing opportunities before they become costly.</p>
      <p className="text-base text-white shadow-text pt-3">
        For South Florida small businesses, the real advantage is in the local support and expertise offered by Geek @
        Your Spot. Deploying Optmyzr is not a DIY project for most small teams. It is about configuring the tool to match
        your business rules, mapping your data correctly, and making sure the automations run as intended in your
        environment. Geek @ Your Spot handles this setup, training your team and tuning the platform so you get the
        results you want without the trial and error of going it alone.</p>
      <p className="text-base text-white shadow-text pt-3">
        In short, Optmyzr is for small teams who want to stop guessing where their ad dollars go, automate the checks
        that catch waste before it happens, and keep ownership of their strategy. It is not for businesses looking to
        hand everything over to a machine or for campaigns so simple that native automation is enough. The next step is
        to identify your biggest pain points and see how Optmyzr, properly set up, can automate them away, so you spend
        less time on firefighting and more on growth.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a id={`tools-marketing-ai-precision-lead-acquisition-optmyzr-right-fit-booking-your-free-consultation${idSuffix}`} href="#consultationAppointment2xl" className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>What should an ad get someone to do: call, book or buy?</li>
        <li>Where do you advertise now: Google, Facebook or another?</li>
        <li>Can you tell which ads bring in customers?</li>
      </ul>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-optmyzr-is-right-for-who-it-is-not-and-what-the-next-step-looks-like" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Optmyzr is right for, who it is not, and what the next step looks like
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
              <h2 id="who-optmyzr-is-right-for-who-it-is-not-and-what-the-next-step-looks-like-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Optmyzr is right for, who it is not, and what the next step looks like
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
