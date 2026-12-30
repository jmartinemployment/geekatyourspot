import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faSitemap,
  faClock,
  faChartPie,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Zero Analyst Required" },
    { icon: faSitemap, color: "text-white", label: "Franchise & Multi-Site Ready" },
    { icon: faClock, color: "text-[#C83803]", label: "Hours Saved Every Week" },
    { icon: faChartPie, color: "text-white", label: "Cross-Channel Spend Clarity" },
    { icon: faRocket, color: "text-[#C83803]", label: "Scale Without Added Staff" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Plai is a strong fit for small businesses and franchise networks in Miami-Dade, Broward, and Palm Beach that want
        to optimize ad spend without building an internal analytics team. If your team is short on time, lacks technical
        marketing skills, or is tired of managing campaigns in separate dashboards, Plai&rsquo;s automation and unified
        reporting will remove most of the friction from your week. The platform is especially well suited for owners and
        managers who want to see what is working, fix what is not, and do it all without learning the technical details
        behind each ad channel.</p>
      <p className="text-base text-white shadow-text pt-3">
        Plai is built for teams who need to make decisions quickly and do not have the luxury of hiring more staff just
        to keep up with reporting or manual optimization. If you are running ads on Meta, Google, TikTok, or LinkedIn and
        feel like you are guessing which ones actually bring in customers, Plai&rsquo;s live dashboards and automated
        budget shifts will help you see and act on the real drivers of ROI. The platform takes care of tracking pixel
        setup, targeting, and reporting automatically, so you are not left second guessing whether your data is accurate
        or your budget is going to waste.</p>
      <p className="text-base text-white shadow-text pt-3">
        For franchise systems or multi-location businesses, Plai&rsquo;s structure is a direct answer to the challenge of
        balancing brand consistency with local flexibility. Headquarters can lock down templates and messaging, while
        local managers can launch campaigns that fit their market. This is a sharp contrast to tools that either force
        every location to work the same way or leave brand standards up to chance. If your business needs both visibility
        and control without building custom workflows for each site, Plai&rsquo;s approach is a fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Plai is not the right tool for every organization. If your business has a dedicated analytics or
        marketing technology team that wants to design custom optimization rules, run advanced experiments, or integrate
        with niche ad channels not supported by Plai, you may find the platform&rsquo;s streamlined approach limiting.
        Plai is not built for deep custom modeling or for environments where every campaign requires a unique, hand-built
        workflow. For those needs, a more open-ended or enterprise-level platform may be better, though it will almost
        always require more setup, more technical skill, and higher ongoing costs.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your business is not yet running ads across multiple channels, or if your spend is too low to justify
        automation, Plai may be more than you need. The platform&rsquo;s strengths show up when there is enough activity
        and budget to benefit from cross-platform optimization and real-time decision making. For very small operations
        that only run occasional ads or stick to a single channel, a simpler tool or even manual management may be a
        better fit until growth demands more structure.</p>
      <p className="text-base text-white shadow-text pt-3">
        The next step for a small business considering Plai is to look at your current ad workflow. If you are spending
        hours each week pulling reports, making manual adjustments, or explaining inconsistent results to your team or
        clients, Plai&rsquo;s unified dashboard and automation can take that burden off your plate. The platform is
        designed to work with the systems you already use and does not require a technical background to operate. Most
        teams see the biggest gains in saved time, fewer errors, and better clarity on what is driving sales, not just
        more data, but data that is actually actionable.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are in a franchise or multi-location context, assess how much time is lost to re-creating campaigns,
        chasing down local teams for updates, or trying to make sense of scattered reports. Plai&rsquo;s structure lets
        you centralize control, enforce brand standards, and still give local managers the tools to act on their own.
        The result is a marketing operation that scales cleanly, without the chaos of manual oversight or the risk of
        local teams going off script.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, if you are weighing Plai against doing nothing, or against piecing together a stack of single-channel
        tools, the decision comes down to what your time is worth and how much you value seeing the full picture. Plai is
        not a magic fix for every marketing problem, but it is a practical answer to the real barriers small businesses
        face with ad spend optimization: time, clarity, and the ability to act on what is actually working. For most
        small teams in South Florida, the payoff is in hours returned to the business and in marketing dollars that go
        where they matter most.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a id={`tools-marketing-ai-precision-lead-acquisition-plai-right-fit-booking-your-free-consultation${idSuffix}`} href="#consultationAppointment2xl" className="text-[#C83803] hover:underline">booking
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
              <h2 id="who-should-use-plai-for-ad-spend-optimization-who-should-not-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who should use Plai for ad spend optimization, who should not, and what to do next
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
              <h2 id="who-should-use-plai-for-ad-spend-optimization-who-should-not-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who should use Plai for ad spend optimization, who should not, and what to do next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
