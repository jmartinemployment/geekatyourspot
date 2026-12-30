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
        Choosing Koala is about more than checking off a list of features. For a small business in West Palm,
        Broward, or Miami-Dade, the right fit means the tool saves real hours, keeps your content true to your
        business, and does not force you into a one-size-fits-all workflow. Start by judging how well Koala’s
        Brand DNA matches your business. If your team spends time correcting generic drafts or re-explaining
        what you do to every tool, Koala’s persistent knowledge base and brand-scoped memory are a direct fix.
        The platform remembers your services, credentials, and audience, so you do not have to start from
        scratch with every new article or campaign. For multi-location businesses, Koala’s ability to store
        separate profiles for each branch means you can finally have genuinely local content, not just a
        find-and-replace city name.</p>
      <p className="text-base text-white shadow-text pt-3">
        Evaluate Koala on the depth of its automation, not just the speed. The system does more than write, it
        plans, drafts, links, and publishes, all with your business’s rules in place. If your main bottleneck
        is the blank page or the time spent reviewing and editing, Koala’s workflow, especially with Polish
        and the outline editor, cuts that down. If you have struggled with agency sticker shock, Koala’s
        approach lets you keep content creation in-house while still getting publish-ready drafts. The
        platform’s real-time data integration means you are not stuck with outdated information or generic
        advice; your content is grounded in current keyword and competitor data.</p>
      <p className="text-base text-white shadow-text pt-3">
        On pricing, Koala is transparent about what you get at each tier. There is a free account that lets
        you test the platform with 5,000 words, a free trial for deeper evaluation, and a self-serve pricing
        model that starts at $99 per month. The trial lets you produce three full generations to judge the
        quality for yourself. For small teams, this means you can see the real impact before making a
        commitment. There are no hidden costs for basic use, and the platform handles the underlying AI model
        costs within the plan, no separate provider accounts or surprise invoices.</p>
      <p className="text-base text-white shadow-text pt-3">
        When weighing Koala against other tools, focus on the consequences for your workflow. Does it remove
        the need to re-enter your business details? Does it keep your content consistent across writers and
        channels? Can it publish directly to your CMS, or does it force you to copy and paste? Koala’s
        integrations with WordPress, Shopify, Webflow, and Ghost, plus
        its&nbsp;API&nbsp;and
        webhook support, are built for small teams that need automation without IT overhead. The platform’s
        folder organization and approval workflows mean you can keep a lean team in sync, even as your content
        volume grows.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit also means thinking about who should set it up. Koala is self-serve for basic use, but the real
        value comes when the configuration matches your business’s structure and goals. Geek @ Your Spot LLC’s
        role is to close the gap between what Koala can do and what your week actually looks like. They handle
        the mapping, the data import, the integration with your existing tools, and the training that keeps
        your team productive. For a small business, this is the difference between another unused software
        license and a working system that saves time and keeps your business visible and trusted online.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-koala-on-fit-and-pricing-for-small-business-content-generation" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Koala on Fit and Pricing for Small Business Content Generation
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
              <h2 id="how-to-judge-koala-on-fit-and-pricing-for-small-business-content-generation-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Koala on Fit and Pricing for Small Business Content Generation
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
