import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faCoins,
  faGaugeHigh,
  faScaleBalanced,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faMagnifyingGlass, color: "text-white", label: "SEO Volume Assessment" },
    { icon: faCoins, color: "text-[#0B162A]", label: "Predictable Tier Pricing" },
    { icon: faGaugeHigh, color: "text-white", label: "Speed & Control Balance" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "Team Workflow Fit" },
    { icon: faChartLine, color: "text-white", label: "Long-Term Organic ROI" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Choosing Scalenut as your AI Content Generation platform comes down to two main questions:
        does it fit the way your team works, and does its pricing model make sense for your budget and growth
        plans? The answer to both depends on how your business creates and uses content, and how much value
        you place on speed, consistency, and control.</p>
      <p className="text-base text-white shadow-text pt-3">
        First, fit. Scalenut is designed for small businesses, content marketers, and teams that need to
        produce a steady flow of SEO-ready articles, social posts, and email campaigns. If your team already
        has expertise, answers to customer questions, process documents, or a defined service list, but
        struggles to turn that knowledge into complete, publishable content, Scalenut is a strong match. The
        platform’s workflow is built for businesses that want to automate the entire content lifecycle: from
        topic research and outline building to draft generation, approval, and publication. This end-to-end
        approach is not common in lighter AI writing tools, which often stop at generating a first draft and
        leave the rest to manual effort.</p>
      <p className="text-base text-white shadow-text pt-3">
        Scalenut stands out for teams that want to maintain a consistent brand voice. If you have struggled
        with content that sounds generic or changes tone from one post to the next, the Brand Kit and tone
        configuration features are a clear advantage. These let you lock in your preferred style, vocabulary,
        and readability, so every article and email sounds like it came from the same business. For a local
        insurance agency or a professional services firm, this is not just a nice-to-have, it is essential for
        building trust with clients who expect expertise and reliability.</p>
      <p className="text-base text-white shadow-text pt-3">
        Scalenut’s fit is also strong for teams that want to compete on local search. The platform’s keyword
        clustering, topical planning, and competitor benchmarking are built to help you target the queries
        that matter in your service area. If you need to rank for “HVAC repair Miami” or “small business
        bookkeeping Broward,” Scalenut’s automation ensures your content is structured to compete with larger,
        better-funded rivals. This is especially important in markets where the top search results are crowded
        with national brands and aggregator sites.</p>
      <p className="text-base text-white shadow-text pt-3">
        On the pricing side, Scalenut is straightforward. It offers three published plans: Individual, Growth,
        and Pro. The Individual Plan is aimed at solo operators and consultants who need a few pieces of
        content each month. The Growth Plan is for emerging businesses that want to scale up content
        production across multiple channels. The Pro Plan targets larger teams or agencies with higher content
        volumes and more advanced workflow needs. All plans come with a free trial, so you can see how the
        platform fits your process before committing.</p>
      <p className="text-base text-white shadow-text pt-3">
        What matters most in judging value is not just the monthly cost, but what you get for it. Scalenut’s
        pricing includes access to its full suite of AI writing and SEO tools, workflow automation, brand
        configuration, and integrations with platforms like WordPress. There are no hidden fees for basic
        features, and the platform’s modular approach means you are not paying for unused extras. For a small
        team, the ability to automate research, drafting, optimization, and approval in one place can replace
        the need for multiple point solutions, and the overhead of managing them.</p>
      <p className="text-base text-white shadow-text pt-3">
        Another point to consider is the cost of not automating. If your team is losing billable hours to
        manual writing, or if your website and social channels sit idle because content is too hard to
        produce, the opportunity cost quickly outpaces the monthly price of Scalenut. Compared to hiring a
        local agency or freelance writer, Scalenut’s plans are a fraction of the cost, with the added benefit
        of speed, control, and brand consistency.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit is not universal. If your business relies on highly technical, regulated, or creative content that
        must be written by a subject matter expert from scratch, Scalenut’s automation may not be the right
        tool for every project. The platform excels at turning structured knowledge, FAQs, process notes,
        customer questions, into publishable content, but it is not a replacement for deep-dive thought
        leadership or original research. For most small businesses, though, the bulk of content needs fall
        squarely within Scalenut’s strengths.</p>
      <p className="text-base text-white shadow-text pt-3">
        The buying decision should also weigh the value of ongoing support and implementation. Geek @ Your Spot LLC’s role is to ensure Scalenut is set up to fit your real workflow, map your data correctly, and
        train your team to get the most out of the platform. This is not a “set and forget” tool; it is a
        system that grows with your business. The right implementation makes the difference between a tool
        that adds value every week and one that sits unused after the first month.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, judge Scalenut on whether it can turn your team’s expertise into a consistent, branded,
        and optimized content stream, without adding headcount or losing control. Weigh its published pricing
        against the cost of manual effort and missed opportunities. And look for a fit not just in features,
        but in how well it matches the way your business actually works. For most small businesses in
        Miami-Dade, Broward, and West Palm Beach, Scalenut is built to deliver results that show up in your
        search rankings, your sales pipeline, and your day-to-day workload.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-scalenut-on-fit-and-pricing-for-your-small-business" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Scalenut on Fit and Pricing for Your Small Business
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
              <h2 id="how-to-judge-scalenut-on-fit-and-pricing-for-your-small-business-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Scalenut on Fit and Pricing for Your Small Business
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
