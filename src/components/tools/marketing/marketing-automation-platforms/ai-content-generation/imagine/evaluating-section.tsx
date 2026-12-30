import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faFileInvoiceDollar, faCoins, faUsers, faChartLine } from "@fortawesome/free-solid-svg-icons";


export default function EvaluatingSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Match Goals to Output" },
    { icon: faFileInvoiceDollar, color: "text-[#0B162A]", label: "Transparent Seat Pricing" },
    { icon: faCoins, color: "text-white", label: "Clear ROI Per Campaign" },
    { icon: faUsers, color: "text-[#0B162A]", label: "Team Collaboration Needs" },
    { icon: faChartLine, color: "text-white", label: "Scalable Growth Fit" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Choosing Imagine is about more than ticking off a feature list. The real question is whether it fits
        the way your team actually works, at a price that makes sense for a small business in South Florida.
        Here is how to weigh that decision, using what Imagine itself publishes about its plans and approach.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with who Imagine is built for. The platform is designed for teams that need to generate
        commercial-quality content, images, video, audio, and ads, without a full creative department. It
        suits small businesses, solo entrepreneurs, and lean marketing teams who want a repeatable, brand-safe
        process. If your business relies on one-off, bespoke creative or has a marketing agency on retainer
        for every campaign, Imagine is likely more system than you need. But if you want to move from ad hoc,
        last-minute content to a steady, professional pipeline, this is the toolset to consider.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit also means looking at how Imagine handles your specific pain points. If you are tired of the
        “blank page” every week, Imagine’s workflow canvas and brand kit enforcement mean you never start from
        zero. If your staff changes or someone is out, the process does not fall apart, every step, rule, and
        approval is captured in the system. For businesses that run recurring offers, need to match content
        across channels, or must keep visual consistency, these are not nice-to-haves, they are what keep your
        marketing machine running.</p>
      <p className="text-base text-white shadow-text pt-3">
        Budget is the next filter. Imagine offers a free plan for those who want to try the basics, limited
        generations, lower resolutions, and no team features. This is a safe way to see if the workflow and
        output quality fit your needs, without risk. For teams that need more, higher output, better quality,
        or collaborative features, Imagine’s published pricing shows a scale plan with 40 seats at $350 per
        month. There are also team plans and custom options for larger groups, but for most small businesses,
        the free or entry-level team plan is where you start.</p>
      <p className="text-base text-white shadow-text pt-3">
        The key is that Imagine’s pricing is based on seats and features, not on unpredictable usage or hidden
        fees. You know what you are paying for: the ability to run standardized workflows, keep everyone on
        the same page, and produce as much content as your plan allows. For a three-person marketing team or a
        small office with rotating roles, this means you can budget with confidence. If your team grows or
        your needs change, you can upgrade for more seats or features as needed, without starting over or
        renegotiating a contract.</p>
      <p className="text-base text-white shadow-text pt-3">
        When comparing Imagine to hiring a local agency or freelance designer, the numbers matter. Even a
        single campaign with an agency can run into thousands of dollars; ongoing retainer fees add up fast.
        Imagine gives you a predictable monthly cost, with the ability to produce as many campaigns as you
        want within your plan. For businesses that need to scale up or down with seasonal demand, this
        flexibility is a real advantage.</p>
      <p className="text-base text-white shadow-text pt-3">
        One area to look at closely is how Imagine handles commercial rights and data privacy. On paid plans,
        you own the rights to what you generate, critical for businesses that need to use assets in ads, on
        their site, or in print. Your brand assets and outputs are private to your workspace; Imagine does not
        use your content to train its models. This matters for regulated industries, sensitive campaigns, or
        any team that values control over its own materials.</p>
      <p className="text-base text-white shadow-text pt-3">
        Support and onboarding are also part of fit. Imagine is a platform, not a service, there is no
        built-in agency to do the work for you. This is where Geek @ Your Spot LLC comes in: configuring your
        workflows, mapping your brand kit, and training your team so you get value from day one. If you want a
        tool that simply works out of the box, be ready to invest in setup or partner with an expert who knows
        the platform.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, judge Imagine by how well it fits into your existing stack. If you already use Shopify,
        Google Analytics, or
        a&nbsp;CRM, check
        whether Imagine can connect directly or whether you will need to bridge the gap manually. For most
        small businesses, the real win is in the workflow automation and brand governance, not in deep
        technical integrations. But if integration is a must, talk to Geek @ Your Spot LLC about what is possible
        with Imagine’s MCP server and available connectors.</p>
      <p className="text-base text-white shadow-text pt-3">
        The bottom line: Imagine is a good fit for small businesses that want to get out of the content grind,
        enforce brand standards, and produce campaign-ready assets without agency overhead. Its pricing is
        clear, its workflow is repeatable, and its commercial terms are written for business use. If you need
        a tool that scales with your ambition but does not lock you into a one-size-fits-all process, this is
        where to start your evaluation.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-imagine-on-fit-and-pricing-for-your-business" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Imagine on Fit and Pricing for Your Business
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
              <h2 id="how-to-judge-imagine-on-fit-and-pricing-for-your-business-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Imagine on Fit and Pricing for Your Business
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
