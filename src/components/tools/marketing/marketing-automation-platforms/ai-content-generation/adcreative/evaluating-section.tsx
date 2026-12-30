import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScaleBalanced,
  faFileInvoiceDollar,
  faShieldHalved,
  faUsers,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faScaleBalanced, color: "text-white", label: "Assess Workflow Fit" },
    { icon: faFileInvoiceDollar, color: "text-[#0B162A]", label: "Transparent $249 Tier" },
    { icon: faShieldHalved, color: "text-white", label: "7-Day Free Trial" },
    { icon: faUsers, color: "text-[#0B162A]", label: "Up to 10 Users" },
    { icon: faChartLine, color: "text-white", label: "Higher Lead Return" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        A buyer should judge AdCreative by how directly it addresses the real constraints and needs of small-budget,
        local advertising. The first test is fit: does the platform deliver conversion-focused ad creative, copy,
        and visuals with the speed, quality, and brand control that a small business cannot get from generic DIY
        tools or expensive agencies? The second is the pricing model, does it make sense for a business spending
        under $500 a month on ads, and does it scale if your needs grow (<a id={`tools-marketing-budget-ad-copy-message-validation-adcreative-evaluating-source-adcreative-ai${idSuffix}`} href="https://www.adcreative.ai/use-case/e-commerce" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">AdCreative</a>,
        as of Oct 23, 2026)?</p>
      <p className="text-base text-white shadow-text pt-3">
        AdCreative is designed for teams that need professional ad creative but cannot justify hiring a full-time
        designer or copywriter. Its fit is strongest for small businesses in South Florida, especially those in
        Miami-Dade, Broward, and West Palm Beach counties, who are running local ads with a daily budget that leaves
        no room for error. The platform’s automation replaces the need for manual copywriting, design, testing, and
        validation, which means you get more creative output and more message testing for every dollar spent. If
        your team is currently burning hours writing ad copy, picking stock photos, or trying to adapt generic
        templates, AdCreative is a direct replacement for that manual work.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit also depends on your need for brand consistency and control. AdCreative’s configuration lets you lock in
        your logo, colors, fonts, and messaging tone, so every ad produced is on-brand. This is not just a cosmetic
        feature, it is central to building trust with local customers who see your ads across Meta, Google, and
        LinkedIn. If you have struggled with off-brand or inconsistent ads from other DIY tools, AdCreative’s
        approach will solve that pain point.</p>
      <p className="text-base text-white shadow-text pt-3">
        Another fit factor is how AdCreative handles creative fatigue and message validation. The platform’s
        automation logic creates fresh variants and flags underperforming ads, so your campaigns stay effective
        without constant manual oversight. For small businesses that cannot afford to waste a week’s budget on stale
        creative, this is a practical advantage. The platform’s built-in frameworks (AIDA, PAS, direct offer,
        testimonial, before-and-after) mean you do not have to guess which copy structure to use, AdCreative
        generates and tests them for you, then surfaces the top performers.</p>
      <p className="text-base text-white shadow-text pt-3">
        On pricing, AdCreative’s model is built to be transparent and affordable for teams that need to keep
        overhead low. The published Pro plan is $249 per month, with 300 credits for creative generation, a 10-user
        cap, and all AI assets unlocked (<a id={`tools-marketing-budget-ad-copy-message-validation-adcreative-evaluating-source-adcreative-ai-2${idSuffix}`} href="https://www.adcreative.ai/industries/fashion-apparel" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">AdCreative</a>,
        as of Oct 23, 2026). For small businesses, this is less than the cost of a single freelance designer or
        agency retainer. There are also quarterly and yearly plans with published discounts for longer commitments,
        and a 7-day free trial so you can test the platform before committing. There are no hidden fees for basic
        use, everything needed for high-volume creative generation, brand control, and ad platform integration is
        included in the core subscription. Before you start the trial, read the renewal and refund terms, put the
        trial end date in your calendar, and cancel before it passes if you decide not to continue.</p>
      <p className="text-base text-white shadow-text pt-3">
        When weighing AdCreative against other options, consider what you get for the price. Traditional creative
        production, whether hiring in-house, working with agencies, or buying stock assets, quickly exceeds $249 a
        month, especially when you factor in the time spent managing revisions and approvals (<a id={`tools-marketing-budget-ad-copy-message-validation-adcreative-evaluating-source-adcreative-ai-3${idSuffix}`} href="https://www.adcreative.ai/industries/fashion-apparel" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">AdCreative</a>,
        as of Oct 23, 2026). Generic DIY tools may be cheaper on paper, but they do not automate message validation,
        creative fatigue management, or brand consistency at the same level. AdCreative’s advantage is that it
        delivers not just more output, but better-fit output, with every asset optimized for conversion and local
        relevance.</p>
      <p className="text-base text-white shadow-text pt-3">
        Fit is also about scale. AdCreative supports batch generation and multi-user access, so as your business
        grows or your campaign volume increases, you do not hit a ceiling. The 10-user limit on the Pro plan is
        enough for most small teams, and the ability to generate hundreds of creatives in seconds means you can
        support seasonal promotions, A/B testing, and new service launches without bottlenecks. If you need more,
        the platform’s published plans make it clear what you get at each tier.</p>
      <p className="text-base text-white shadow-text pt-3">
        A buyer should also look at the practical impact: how much time does AdCreative save your team each week,
        how many errors or inconsistencies does it remove, and how much more qualified traffic or leads do you see
        for the same ad spend? The answer is rarely about feature count, it is about whether the automation and
        validation logic actually free up your team to focus on sales and service, rather than copywriting and
        design. If your current process is manual, slow, or error-prone, AdCreative is a strong fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, judge AdCreative by how well it solves the real problems of small-budget, local advertising:
        wasted spend, inconsistent brand presentation, manual copywriting, creative fatigue, and lack of message
        validation. The pricing model is published and straightforward, with a free trial for proof of fit. For
        small businesses who need every ad dollar to work harder, AdCreative is purpose-built to deliver more
        conversions, faster, and with less manual effort.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-a-buyer-should-judge-adcreative-on-fit-and-on-its-pricing-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How a buyer should judge AdCreative on fit and on its pricing model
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
              <h2 id="how-a-buyer-should-judge-adcreative-on-fit-and-on-its-pricing-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How a buyer should judge AdCreative on fit and on its pricing model
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
