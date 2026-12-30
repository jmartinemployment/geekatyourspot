import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faCoins,
  faGaugeHigh,
  faClipboardCheck,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Local Service Businesses" },
    { icon: faCoins, color: "text-white", label: "Micro-Budget Owners" },
    { icon: faGaugeHigh, color: "text-[#C83803]", label: "Control Without Retainers" },
    { icon: faClipboardCheck, color: "text-white", label: "Structured 4-Phase Plan" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Data-Driven Pilot Proof" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Google Performance Max is the right fit for small businesses that run their own advertising, have a monthly
        budget under $500, and need to see results without hiring an agency or spending hours a week on manual
        tweaks. It is built for owners and teams who want to keep control but cannot afford to risk a week’s spend
        on a single misstep. If your business depends on local buyers in a defined service area, like a plumber, a
        local retailer, or a neighborhood service provider, Google Performance Max delivers the controls and
        automation you need to compete with larger brands without the overhead.</p>
      <p className="text-base text-white shadow-text pt-3">
        The businesses that get the most out of Google Performance Max are those who face the daily reality of
        micro-budget advertising. They cannot afford to let Google or Meta’s default settings burn through their
        spend, and they do not have a dedicated marketing team to catch every issue. For these teams, Google
        Performance Max removes the need for constant dashboard checks, manual bid adjustments, and creative
        refreshes. It keeps the focus on high-intent local buyers and adapts to changes in search volume,
        competition, and user behavior in real time. The result is more efficient spend, less waste, and a clear
        view of what is working week to week.</p>
      <p className="text-base text-white shadow-text pt-3">
        Google Performance Max is not right for everyone. If your business has a large marketing budget and can
        afford a dedicated agency or in-house ad manager, you may want the deeper customization and hands-on
        creative strategy that comes with that investment. Likewise, if your audience is national or global, and you
        need to manage hundreds of campaigns across many regions, Google Performance Max’s focus on local,
        micro-budget optimization may not be the best fit. The platform is designed for teams that need automation
        and control at the local level, not for those running complex, multi-country ad operations.</p>
      <p className="text-base text-white shadow-text pt-3">
        Deciding if Google Performance Max is the right move starts with a clear look at your current ad spend, your
        geography, and your capacity for manual campaign management. If you are spending under $500 a month and find
        yourself losing hours to dashboard tweaks or seeing your budget disappear on junk clicks, Google Performance
        Max is likely to deliver immediate value. It is also a good fit if you have tried agency services and found
        the cost outweighed the benefit, or if you have used platform automation and still ended up with poor
        results due to lack of local targeting or creative fatigue.</p>
      <p className="text-base text-white shadow-text pt-3">
        Your next step is to map your business objectives against what Google Performance Max offers. If your goal
        is to reach high-intent buyers in a specific area, keep your ad creative fresh, and avoid overspending on
        bad clicks, Google Performance Max gives you the tools to do it. If you need to see how it fits with your
        existing systems or want to know how it would handle your data, the deployment process with Geek @ Your Spot
        is designed to answer those questions upfront. You get a structured plan for integration, data mapping, and
        configuration, so you know exactly what to expect before you commit.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in South Florida, the choice is often between losing budget to platform defaults or
        taking control with a system built for your reality. Google Performance Max is for those who want to stop
        guessing and start running campaigns that actually work at a local, micro-budget level. The best next step
        is to define your own goals, assess your current pain points, and see where Google Performance Max’s
        automation and controls can close the gap. If you fit the profile, a small, local team with limited spend
        and no appetite for agency retainers, Google Performance Max is built for you.</p>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-ai-precision-lead-acquisition-google-performance-max-xlink-blog${idSuffix}`} href="/blog/marketing/ad-spend-optimization/how-local-miami-small-businesses-can-stop-wasting-ad-budget-and-start-seeing-real-returns" className="text-[#C83803] hover:underline">How Local Miami Small Businesses Can Stop Wasting Ad Budget and Start Seeing Real Returns</Link> shows what Performance Max does with a micro-budget that a manual bid change cannot: it watches conversion data in real time and shifts spend between Google Search, Maps and social feeds as a local spike or slump hits, while keeping delivery inside the geography you define. The post is equally clear about where the evidence stops: what is on record are platform dashboards and time-saving claims, not independent ROI figures for Miami, so your pilot is the proof. Deciding which zip codes and segments get your dollars before automation starts is the work of the four-phase assessment in our <Link id={`tools-marketing-ai-precision-lead-acquisition-google-performance-max-xlink-pillar${idSuffix}`} href="/use-cases/marketing/ad-spend-optimization/ai-precision-lead-acquisition" className="text-[#C83803] hover:underline">AI Precision Lead Acquisition</Link> guide.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a href="#consultationAppointment2xl" id={`tools-marketing-ai-precision-lead-acquisition-google-performance-max-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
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
              <h2 id="who-google-performance-max-is-right-for-who-it-is-not-and-how-to-decide-your-next-step" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Google Performance Max is right for, who it is not, and how to decide your next step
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
              <h2 id="who-google-performance-max-is-right-for-who-it-is-not-and-how-to-decide-your-next-step-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Google Performance Max is right for, who it is not, and how to decide your next step
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
