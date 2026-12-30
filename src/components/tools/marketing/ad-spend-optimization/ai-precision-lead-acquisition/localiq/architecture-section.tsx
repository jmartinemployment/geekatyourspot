import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSitemap,
  faComments,
  faDatabase,
  faPlug,
  faLock,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function ArchitectureSection() {
  const points = [
    { icon: faSitemap, color: "text-white", label: "All-In-One Ad Hub" },
    { icon: faComments, color: "text-[#0B162A]", label: "Dash AI Lead Engagement" },
    { icon: faDatabase, color: "text-white", label: "Single-Tag Web Tracking" },
    { icon: faPlug, color: "text-[#0B162A]", label: "Direct CRM & Open API" },
    { icon: faLock, color: "text-white", label: "Isolated Business Data" },
  ];

  const body = () => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        LocaliQ is built as an all-in-one digital marketing platform that brings together campaign management, lead
        tracking, and reporting in one place. For a small business in South Florida, this means you do not have to
        juggle half a dozen tools or export spreadsheets just to see what your ads are doing. Everything you need to
        track, optimize, and prove your results is inside the platform.</p>
      <p className="text-base text-white shadow-text pt-3">
        At the core, LocaliQ&rsquo;s architecture is designed for integration and centralization. The platform
        connects directly to major ad networks, Google, Meta (Facebook and Instagram), TikTok, Snapchat, and pulls in
        performance data from each. It does not stop at ad clicks or impressions: LocaliQ also tracks calls, web
        forms, chat, and even SMS responses, unifying all <GlossaryLink slug="customer-touchpoint" className="text-[#0B162A] hover:underline">customer touchpoints</GlossaryLink>. This is managed through a single
        dashboard, so you can see every lead and every interaction, no matter where it started.</p>
      <p className="text-base text-white shadow-text pt-3">
        For lead management, LocaliQ&rsquo;s Dash suite uses AI-driven tools that capture, qualify, and track every
        inquiry. Whether a prospect calls your business, fills out a web form, or sends a message through social media,
        the system logs the contact and attributes it to the campaign, channel, and creative that generated it.
        Dash&rsquo;s <GlossaryLink slug="ai-agent" className="text-[#0B162A] hover:underline">AI agents</GlossaryLink> can engage leads by SMS, phone, or chat, answering questions and booking appointments
        automatically, even outside business hours. All these interactions are summarized and prioritized, so you
        never lose track of a hot lead.</p>
      <p className="text-base text-white shadow-text pt-3">
        On the integration front, LocaliQ supports direct CRM connections, including with HubSpot, Liine,
        ServiceTitan, and Yardi. This means you can link your marketing data to your sales pipeline, closing the loop
        between ad spend and real revenue. With ROAS reporting, you see not just how many leads you got, but which
        ones turned into paying customers and what they spent. For businesses with multiple locations, the platform
        can break down results by branch, helping you allocate budget to the locations that deliver the best return.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform&rsquo;s open API makes it possible to connect LocaliQ with other business systems you already
        use. If you have custom reporting tools, analytics platforms, or unique workflows, you can integrate them
        without having to switch everything over. For most small businesses, though, the built-in reporting and
        analytics are more than enough. The dashboard aggregates data from every campaign and channel, letting you
        filter by time period, channel, or campaign objective to see what is working now, not just what worked last
        month.</p>
      <p className="text-base text-white shadow-text pt-3">
        Tracking is handled with a single piece of code that you add to your website. This code tracks calls, leads,
        and traffic from every channel, tying each conversion back to the right campaign. You do not have to manage
        multiple pixels or worry about missing attribution, LocaliQ&rsquo;s unified tracking keeps your data clean and
        your reporting accurate.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that rely on location targeting, LocaliQ&rsquo;s architecture includes advanced geofencing and
        smart-radius controls. The platform uses signals from WiFi, GPS, and cellular data to target ads only to
        people who are physically near your business or in zones you define. This ensures your ad spend is going to
        real prospects, not wasted on out-of-area impressions. For example, an apartment complex using LocaliQ&rsquo;s
        geofencing signed multiple new leases by targeting medical professionals near a hospital, a result the platform
        {" "}<GlossaryLink slug="attributes" className="text-[#0B162A] hover:underline">attributes</GlossaryLink> directly to its location-based targeting.</p>
      <p className="text-base text-white shadow-text pt-3">
        Data storage and access are built for transparency and control. All leads, campaign activity, and performance
        metrics are stored in a unified, easy-to-read view. You can see every interaction, from the first click to the
        final sale, and filter or export the data as needed for your records or other systems. Automated email
        messaging, call tracking, and chat are all logged and attributed, so you have a complete record of every
        touchpoint.</p>
      <p className="text-base text-white shadow-text pt-3">
        Security and privacy are handled by isolating each business&rsquo;s data, so your leads and results are never
        mixed with another business&rsquo;s. You control who has access to your dashboard and can set permissions for
        team members as needed. For regulated industries or those with special compliance needs, the platform can be
        configured to limit data access and retention according to your requirements.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform is not just a reporting tool, it is a live operating system for your ad spend. Automated
        optimization, lead engagement, and reporting all run on the same data foundation, so when the system
        reallocates budget or changes a bid, it is working from the most current and complete set of signals. This
        means your campaigns are always based on what is happening now, not on a lagging report or stale data.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Direct connections to all major ad networks, with unified tracking for calls, forms, chats, and SMS.</li>
        <li>AI-driven lead management and automated engagement through Dash, with 24/7 coverage.</li>
        <li>Built-in integrations for HubSpot, Liine, ServiceTitan, and Yardi, plus open API for custom needs.</li>
        <li>Single tracking code for all web and call activity, eliminating fragmented attribution.</li>
        <li>Advanced geofencing and physical proximity targeting for hyper-local reach.</li>
        <li>Centralized, always-on dashboard for live performance, lead, and revenue reporting.</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        For a small business, this means you do not need to build a custom stack or hire a developer to get real ad
        spend optimization. LocaliQ&rsquo;s architecture is designed to plug into what you already run, give you full
        control and visibility, and automate the parts of marketing that waste your time and budget. The platform
        holds everything in one place, connects to what matters, and lets you prove exactly what your ad dollars
        delivered.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="what-localiq-connects-holds-and-integrates-its-real-architecture-for-small-business-ad-spend" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What LocaliQ connects, holds, and integrates, its real architecture for small business ad spend
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 hidden lg:block">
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
              <h2 id="what-localiq-connects-holds-and-integrates-its-real-architecture-for-small-business-ad-spend-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What LocaliQ connects, holds, and integrates, its real architecture for small business ad spend
              </h2>
              {body()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
