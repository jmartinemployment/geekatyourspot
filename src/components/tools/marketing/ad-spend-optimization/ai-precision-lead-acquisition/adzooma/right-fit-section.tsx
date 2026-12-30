import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faUsers,
  faGaugeHigh,
  faClipboardCheck,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Multi-Channel Teams" },
    { icon: faUsers, color: "text-white", label: "Growing Local Agencies" },
    { icon: faGaugeHigh, color: "text-[#C83803]", label: "Hands-On Control" },
    { icon: faClipboardCheck, color: "text-white", label: "Fast Guided Setup" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Free Tier Trial" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Adzooma is designed for small businesses and agencies that want direct control over their paid ad spend, need to
        manage multiple accounts, and lack the time or resources for daily manual optimization. It is not a
        one-size-fits-all solution; its real strength is in automating the routine, surfacing the urgent, and making
        optimization possible for teams with limited headcount.</p>
      <p className="text-base text-white shadow-text pt-3">
        The businesses that benefit most from Adzooma are those running ads on Google, Meta, and Microsoft platforms and
        struggling with fragmented reporting, dashboard fatigue, or slow response to underperforming campaigns. If you
        are a small business in Miami-Dade, Broward, or Palm Beach counties, and you are losing hours every week to
        manual checks, Adzooma&rsquo;s unified dashboard and automated audits can return that time to you. The
        platform&rsquo;s automation rules and alerting mean you do not have to be logged in daily to catch spend leaks or
        performance drops. This is especially valuable for teams where one person wears many hats and cannot afford to
        let a campaign run unchecked for days.</p>
      <p className="text-base text-white shadow-text pt-3">
        Adzooma is also a strong fit for agencies managing multiple client accounts. Unlimited ad accounts on all plans,
        white-label reporting on Silver and Gold, and the ability to prioritize and apply fixes across accounts make it
        possible to deliver consistent, timely optimization without scaling up staff. Agencies can manage Shopping
        campaigns at scale, apply optimizations faster, and surface the most impactful changes for each client.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Adzooma is not the right tool for every business. If your advertising is limited to a single platform
        and you are comfortable with that platform&rsquo;s own management tools, the added value of cross-platform
        management and automation may not justify the switch. Similarly, if your business requires deep custom predictive
        analytics, advanced attribution modeling, or integration with non-supported ad networks, Adzooma is not a
        replacement for enterprise tools like Adobe Mix Modeler or Optimove. It is also not a fit for businesses that
        want to fully outsource decision-making; Adzooma surfaces recommendations and automates routine actions, but you
        remain in control of what changes are made.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses who want to use Adzooma, the next step is to evaluate how your current ad account structure
        maps to its unified dashboard. Consider whether you have multiple Google, Meta, or Microsoft Ads accounts that
        could benefit from centralized monitoring. Review your current pain points: are you missing optimization
        opportunities because you are not logging into every platform daily, or are you struggling to track spend and
        performance across channels? If so, Adzooma&rsquo;s daily audits, prioritized recommendations, and automation
        rules can address these gaps.</p>
      <p className="text-base text-white shadow-text pt-3">
        When deploying Adzooma with Geek @ Your Spot, implementation starts with connecting every ad account and running
        an initial audit. This surfaces immediate fixes, pausing underperforming ads, correcting budget pacing, and
        flagging tracking errors. Geek @ Your Spot then configures automation rules, alert thresholds, and reporting
        logic tailored to your business goals. The process is designed to minimize disruption: you keep control over
        every change, and most optimizations can be applied with a click. Where a recommendation cannot be actioned
        directly in Adzooma, the platform provides step-by-step guidance for making the change in Google or Microsoft
        Ads.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses not ready to commit, Adzooma offers a Free plan with monthly audits and limited automation. This
        is a practical way to trial the platform and see whether its recommendations align with your business needs.
        Silver and Gold plans add more frequent audits, unlimited alerting, and white-label reporting for agencies or
        teams needing higher touch. Pricing is not usage-based, so small businesses can scale accounts and automation
        without surprise costs.</p>
      <p className="text-base text-white shadow-text pt-3">
        In the end, Adzooma is for small businesses and agencies that want to stop losing money to slow, manual ad
        management and need a platform that surfaces, ranks, and helps fix what matters most. It is not for businesses
        seeking a set-and-forget solution or those whose needs go beyond the supported ad networks and automation scope.
        For those in South Florida ready to reclaim their time and budget, the next step is to review your current ad
        account structure, identify where you are losing hours or missing spend leaks, and assess whether
        Adzooma&rsquo;s unified approach matches your goals.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a id={`tools-marketing-ai-precision-lead-acquisition-adzooma-right-fit-booking-your-free-consultation${idSuffix}`} href="#consultationAppointment2xl" className="text-[#C83803] hover:underline">booking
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
              <h2 id="who-adzooma-is-for-who-it-is-not-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Adzooma Is For, Who It Is Not, and What to Do Next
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
              <h2 id="who-adzooma-is-for-who-it-is-not-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Adzooma Is For, Who It Is Not, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
