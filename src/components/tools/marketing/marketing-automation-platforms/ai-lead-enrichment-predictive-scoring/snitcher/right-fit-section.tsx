import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faUserCheck,
  faScaleBalanced,
  faCalendarCheck,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
export default function RightFitSection() {

  const points = [
    { icon: faUsers, color: "text-[#C83803]", label: "B2B Growth Teams" },
    { icon: faUserCheck, color: "text-white", label: "High-Intent Inbound Funnels" },
    { icon: faScaleBalanced, color: "text-[#C83803]", label: "Clear ICP Fit" },
    { icon: faCalendarCheck, color: "text-white", label: "Ready To Act" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Implementation Support" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Snitcher is built for small and mid-sized B2B teams that need to turn website traffic into real
        pipeline, but cannot afford to waste hours or dollars on tools that promise the world and deliver
        little for their scale. If you are a South Florida business in Miami-Dade, Broward, or West Palm
        Beach, and your team spends more time guessing than selling, Snitcher is likely a fit. The platform is
        best for sales and marketing teams who want to see which companies are on their site right now, route
        the right leads to the right people, and automate the hand-off from web visit to sales follow-up with
        minimal friction.</p>
      <p className="text-base text-white shadow-text pt-3">
        Snitcher works especially well for teams running outbound and inbound sales together, where knowing
        exactly who is researching your services is the difference between a cold call and a warm
        introduction. It is also a strong choice for teams who need to prove campaign ROI, Snitcher tracks
        which campaigns bring in real companies, not just clicks, and ties spend to pipeline. If your business
        relies on repeat visits, pricing page engagement, or detailed content as buying signals, Snitcher’s
        behavioral tracking and intent scoring make those signals visible and actionable.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses using HubSpot, Salesforce, Pipedrive,
        Zoho&nbsp;CRM, Slack, or Zapier, Snitcher integrates directly,
        so your team keeps its existing workflow. Unlimited seats and automations on every plan mean you are
        not paying extra as your team grows or as you add new processes. The setup is simple, one script in
        your site’s header, and there is no ongoing maintenance or warehouse to manage. You get a 14-day trial
        without entering a card, and you can cancel month-to-month if it does not deliver.</p>
      <p className="text-base text-white shadow-text pt-3">
        Snitcher is not for everyone. If your business is B2C, or most of your web traffic comes from home or
        mobile networks, the identification rate will be lower. If you need global person-level
        identification, Snitcher’s strongest coverage is US-based; outside the US, you will see company-level
        only. Teams that run dozens of microsites or subdomains should know that each domain is billed
        separately, which can add up if you have a sprawling web presence. And if you are looking for a
        platform that builds complex predictive models across multiple data sources, or that automates every
        step of your sales and marketing funnel, you may want to consider a broader tool like 6sense or
        ActiveCampaign.</p>
      <p className="text-base text-white shadow-text pt-3">
        The best way to know if Snitcher is right for your business is to run a trial with your own traffic.
        Because every company’s web audience is different, and because Snitcher identifies companies based on
        corporate network signals, the number and quality of leads you see will depend on your actual
        visitors. The trial makes this clear within a day: you will see which companies are browsing, which
        pages they are reading, and how those visits map to your existing customer list or target accounts. If
        you do not see value, you walk away with no cost.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams that want to get the most from Snitcher, the real work is in configuring the right filters
        and automation to match your sales process. Geek @ Your Spot LLC handles this for South Florida
        businesses, mapping your data, connecting your&nbsp;CRM, and
        setting up the alerts and workflows that matter for your team. This is not just about plugging in a
        tool, but about tuning it to your market, your campaigns, and your sales cycle. The goal is to make
        sure every high-intent visitor is surfaced, enriched, and routed to the right person before they go
        cold.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your team is still spending more time on detective work than on selling, or if
        your&nbsp;CRM&nbsp;is full of anonymous web visits that never
        turn into deals, Snitcher is worth a close look. It is not a silver bullet, and it does not identify
        every visitor, but it is a practical, affordable way to make your website work harder for your sales
        team. For the Miami-Dade team who watched another week’s worth of traffic slip away, the next step is
        not to wait for another form fill that never comes, it is to see, in real time, who is already
        interested and ready to buy.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-lead-enrichment-predictive-scoring-snitcher-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Do most new clients find you, or do you prospect out to them?</li>
        <li>How do you find decision-makers&#39; contact details now?</li>
        <li>Do you use a CRM? If so, which one do you use?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-lead-enrichment-predictive-scoring-snitcher-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/lead-enrichment-and-predictive-scoring-how-south-florida-can-turn-more-leads-into-sales" className="text-[#C83803] hover:underline">Lead Enrichment to Close More Sales</Link> describes what Snitcher does at the top of the funnel and the discipline it demands: visitor IPs mapped to verified business profiles, an intent score built from which pages a company reads and how often, and alerts that only help once you segment them to your target accounts instead of a generic list. It is equally plain that identifying a company is not closing it, and that a rep still has to call that day. Whether your traffic comes mostly from corporate networks, where Snitcher identifies best, is checked in the data quality phase of the four-phase assessment in our <Link id={`tools-marketing-marketing-automation-platforms-ai-lead-enrichment-predictive-scoring-snitcher-xlink-pillar${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-lead-enrichment-predictive-scoring" className="text-[#C83803] hover:underline">AI Lead Enrichment &amp; Predictive Scoring</Link> guide before anything is connected.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-snitcher-is-for-who-it-is-not-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Snitcher Is For, Who It Is Not, and What to Do Next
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
              <h2 id="who-snitcher-is-for-who-it-is-not-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Snitcher Is For, Who It Is Not, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
