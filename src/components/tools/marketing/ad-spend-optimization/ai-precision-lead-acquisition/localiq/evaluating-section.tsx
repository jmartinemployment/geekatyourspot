import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScaleBalanced,
  faChartPie,
  faCogs,
  faCoins,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function EvaluatingSection() {
  const points = [
    { icon: faScaleBalanced, color: "text-white", label: "Outcome-Based Fit Check" },
    { icon: faChartPie, color: "text-[#0B162A]", label: "Cross-Channel Clarity" },
    { icon: faCogs, color: "text-white", label: "Hands-Off AI Control" },
    { icon: faCoins, color: "text-[#0B162A]", label: "Predictable Flat-Fee Pricing" },
    { icon: faHandshake, color: "text-white", label: "Guided Local Deployment" },
  ];

  const body = () => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        A small business in South Florida should judge LocaliQ on two main criteria: whether its automation and
        reporting actually fit your real-world advertising needs, and how its pricing model lines up with the way you
        buy and use marketing technology. LocaliQ is built for small businesses that need to make every ad dollar
        count, not for those with in-house teams running <GlossaryLink slug="custom-script" className="text-[#0B162A] hover:underline">custom scripts</GlossaryLink> or managing dozens of platforms by hand.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first point of fit is how LocaliQ connects your ad spend to real business outcomes. Unlike tools that only
        show clicks or impressions, LocaliQ&rsquo;s unified dashboard links each lead, whether it comes from a call,
        form, chat, or text, back to the campaign and channel that produced it. This is critical if you are tired of
        guessing which ads actually bring in customers. If your business relies on local leads, phone calls, or
        in-person appointments, LocaliQ&rsquo;s configuration lets you see which campaigns are generating real revenue,
        not just web traffic. The platform&rsquo;s AI-driven optimization keeps your budget focused on high-intent
        keywords, local targeting, and the channels that convert, so you avoid the common leak of spending on broad,
        low-value clicks.</p>
      <p className="text-base text-white shadow-text pt-3">
        A buyer should also look at how LocaliQ handles cross-channel optimization and reporting. If you are running
        ads on Google, Meta, and other platforms, but cannot see performance in one place, LocaliQ addresses this by
        merging data from all channels into a single view. Its Dash platform not only tracks leads but also analyzes
        which campaigns and ads are driving the best results, letting you reallocate spend without the guesswork. This
        is a key fit for businesses that run multiple small campaigns and need to know, in plain terms, what to cut and
        what to double down on.</p>
      <p className="text-base text-white shadow-text pt-3">
        The next fit question is about automation and control. LocaliQ&rsquo;s automation engine is designed to work
        for small teams that do not have the time or expertise to make daily manual adjustments. It pre-tests keywords,
        auto-adjusts bids and creative, and reallocates budget in real time. But it is not a black box. The reporting
        and lead management dashboards show you exactly what is happening, and you can set spending limits at the
        campaign, ad set, or account level. If you want a tool that runs itself but still gives you visibility and
        control, LocaliQ is a strong fit. If you want to build custom rules, scripts, or highly specialized
        automations, LocaliQ is not the right tool, it is a managed automation platform, not an open sandbox.</p>
      <p className="text-base text-white shadow-text pt-3">
        On the pricing side, LocaliQ uses a flat fee model that includes automated budget optimization. There are no
        extra charges for creative refreshes or optimization cycles. This is different from many ad tech platforms that
        charge by percentage of spend, number of campaigns, or require add-ons for advanced features. For a small
        business, this means you can plan your marketing costs without worrying about hidden fees or unpredictable
        overages. The flat fee covers the automation logic, reporting, and lead management, so you know what you are
        paying for.</p>
      <p className="text-base text-white shadow-text pt-3">
        A buyer should also weigh the value of LocaliQ&rsquo;s integrations. The platform supports open API connections
        with major CRMs, including HubSpot, Liine, ServiceTitan, and Yardi. This means if you already use one of these
        systems, your sales and marketing data can flow directly between platforms, giving you better attribution and
        less manual entry. For businesses that want to keep their existing workflows but add automated ad spend
        optimization, this is a practical advantage. If you use a CRM or system not on this list, check with Geek @
        Your Spot about integration options before committing.</p>
      <p className="text-base text-white shadow-text pt-3">
        It is also important to judge LocaliQ by the outcomes it delivers for businesses like yours. Case studies
        published by LocaliQ show real small businesses seeing higher-quality leads, more calls, and increased
        conversions after deploying the platform. For example, WellnessMD reported a &ldquo;tremendous increase in the
        number of calls and conversions,&rdquo; and Bay Stoves saw &ldquo;a lot more traffic to our website&rdquo; and
        more inbound calls. These are not generic claims, they are evidence from businesses using LocaliQ&rsquo;s
        automated optimization and unified reporting.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, consider the support and implementation model. With Geek @ Your Spot, the setup is handled by a
        consultancy that specializes in small business AI deployments in South Florida. This means your LocaliQ instance
        is configured to match your real sales cycle, data structure, and reporting needs. You do not have to figure
        out attribution mapping or custom integrations alone. The consultancy&rsquo;s four-phase plan, define business
        objectives, assess data quality, choose the right technology, and build an implementation strategy, ensures
        that LocaliQ fits your business, not just the generic small business template.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, judge LocaliQ on whether it connects your ad spend to real sales, delivers clear reporting and
        automation that fit your team&rsquo;s capacity, and offers a pricing model you can plan for. If you want a
        platform that removes manual guesswork, keeps your spend focused, and integrates with your existing tools,
        LocaliQ is a strong candidate for small businesses in West Palm Beach, Broward, and Miami-Dade counties.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-a-buyer-should-judge-localiq-on-fit-and-on-its-pricing-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How a buyer should judge LocaliQ on fit and on its pricing model
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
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
              <h2 id="how-a-buyer-should-judge-localiq-on-fit-and-on-its-pricing-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How a buyer should judge LocaliQ on fit and on its pricing model
              </h2>
              {body()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
