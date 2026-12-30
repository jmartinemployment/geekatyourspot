import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faBullseye,
  faFileInvoiceDollar,
  faGaugeHigh,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Built For Local SMBs" },
    { icon: faBullseye, color: "text-white", label: "Strict Service-Area Reach" },
    { icon: faFileInvoiceDollar, color: "text-[#C83803]", label: "Revenue-Tied ROAS Tracking" },
    { icon: faGaugeHigh, color: "text-white", label: "Fast, Low-Touch Setup" },
    { icon: faRocket, color: "text-[#C83803]", label: "Ready To Scale Spend" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        LocaliQ is the right fit for small businesses in Miami-Dade, Broward, and Palm Beach counties that want to stop
        guessing where their ad budget goes and start making every dollar count. If you are running paid campaigns on
        search and social but cannot track which ads bring in real leads, or you are tired of seeing your daily spend
        disappear on clicks that never convert, LocaliQ&rsquo;s automation and unified dashboard are built for you.</p>
      <p className="text-base text-white shadow-text pt-3">
        LocaliQ works best for businesses that want a hands-off approach to campaign optimization. If you do not have
        time to adjust bids, test new creative, or monitor every channel, its AI-driven engine will handle those jobs
        for you. The platform is tuned for local targeting, making it a good match for service providers, retailers,
        medical practices, real estate offices, and auto groups that depend on reaching customers in a defined area.
        Its geofencing and smart-radius tools ensure your ads only show to people who can actually buy from you, not
        just anyone searching in the state.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you need to track every lead and tie it to a sale, LocaliQ&rsquo;s integration with CRMs like HubSpot and
        ServiceTitan, plus its own lead management dashboard, makes it possible to see which campaign brought in each
        customer. This is crucial for owners who want to see a direct connection between ad spend and revenue, not just
        impressions or clicks. The platform&rsquo;s reporting and analytics are clear and actionable, so you do not
        need to be a data analyst to understand what is working.</p>
      <p className="text-base text-white shadow-text pt-3">
        LocaliQ is not the best fit for businesses that want deep, manual control over every aspect of their ads or for
        those who run highly customized, experimental campaigns across dozens of platforms. If your team prefers to
        hand-tune every bid, run custom scripts, or build intricate attribution models, you may find LocaliQ&rsquo;s
        automation too hands-off. The platform is also not aimed at large enterprises with complex, multi-brand
        structures or those with in-house data engineering teams that already build their own optimization pipelines.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that rely on high-volume e-commerce with global targeting, or those that need advanced
        integrations beyond the supported CRMs and open API, LocaliQ may not cover every edge case. If your advertising
        budget is well into five figures a month and you need granular, channel-by-channel reporting with custom
        attribution logic, you may need a more specialized solution. LocaliQ&rsquo;s flat-fee pricing and bundled
        automation are designed for simplicity and predictability, not for buyers who want to negotiate enterprise
        contracts or custom feature sets.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are considering LocaliQ, your next step is to assess how much time you currently spend managing ad
        accounts, tracking leads, and reporting on results. For most small businesses, the real cost of manual ad
        management is not just the budget wasted on non-converting clicks, it is the hours lost chasing down data, the
        missed follow-ups, and the frustration of not knowing what is working. LocaliQ is designed to replace that
        uncertainty with a system that shows exactly where your money is going and what you are getting back.</p>
      <p className="text-base text-white shadow-text pt-3">
        To get the most from LocaliQ, you should have your ad accounts, CRM, and website tracking in order. The
        platform is built to plug into what you already use, so you do not need to rip out existing systems or retrain
        your team. The onboarding process is straightforward: connect your channels, set your geographic and budget
        controls, and let the AI start optimizing. For businesses that need help with setup, configuration, or data
        mapping, Geek @ Your Spot provides local implementation support, making sure your environment is ready, your
        goals are clear, and your reporting is accurate from day one.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are not sure whether LocaliQ will fit your specific needs, look at the real-world cases: WellnessMD saw
        better lead quality and more conversions, Bay Stoves got more traffic and calls, and a local apartment complex
        signed new leases from a targeted geofencing campaign. These are not abstract promises, they are named outcomes
        from businesses that faced the same problems you do.</p>
      <p className="text-base text-white shadow-text pt-3">
        In the end, LocaliQ is the right choice for small businesses that want to automate the heavy lifting of ad
        spend optimization, see clear results tied to revenue, and keep control over their budget without needing to
        become experts in digital marketing. If you want a tool that works with your existing systems, is proven in the
        field, and is supported by local experts who understand the realities of running a business in South Florida,
        LocaliQ fits that bill. The next move is to see how much time and budget you could save by making the switch,
        and whether you are ready to stop guessing and start knowing.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a id={`tools-marketing-ai-precision-lead-acquisition-localiq-right-fit-booking-your-free-consultation${idSuffix}`} href="#consultationAppointment2xl" className="text-[#C83803] hover:underline">booking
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
              <h2 id="who-localiq-fits-who-it-does-not-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who LocaliQ fits, who it does not, and what to do next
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
              <h2 id="who-localiq-fits-who-it-does-not-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who LocaliQ fits, who it does not, and what to do next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
