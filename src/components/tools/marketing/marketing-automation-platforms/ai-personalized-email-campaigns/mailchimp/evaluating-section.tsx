import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileInvoiceDollar,
  faMoneyBillWave,
  faUsers,
  faFileContract,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function EvaluatingSection() {
  const points = [
    { icon: faFileInvoiceDollar, color: "text-white", label: "Transparent Pricing Tiers" },
    { icon: faMoneyBillWave, color: "text-[#0B162A]", label: "Clear ROI Benchmarks" },
    { icon: faUsers, color: "text-white", label: "Contact List Scaling" },
    { icon: faFileContract, color: "text-[#0B162A]", label: "Flexible Plan Terms" },
    { icon: faLightbulb, color: "text-white", label: "Smart Budget Fit" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Mailchimp’s fit for your business comes down to how its feature set and pricing model match your needs as a
        small team in South Florida. The platform is built for accessibility, with a free tier for up to 250
        contacts and a drag-and-drop interface that requires no technical expertise (<a id={`tools-marketing-ai-personalized-email-campaigns-mailchimp-evaluating-source-mailchimp-com${idSuffix}`} href="https://mailchimp.com/resources/free-marketing-features-overview/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Mailchimp</a>,
        as of Oct 25, 2026). For a business just starting with personalized email campaigns, this means you can
        validate what works without upfront costs or complex setup.</p>
      <p className="text-base text-white shadow-text pt-3">
        When considering Mailchimp, start by weighing how its free plan aligns with your current list size and
        campaign needs. The free tier covers core email marketing, signup forms, <GlossaryLink slug="landing-page" className="text-[#0B162A] hover:underline">landing
        pages</GlossaryLink>, and basic automation. If your contact list is small and you’re running straightforward
        campaigns, you can get real value before ever paying. However, the free plan limits you to one seat and 250
        contacts, with a maximum of 500 sends per month and a daily cap of 250 (<a id={`tools-marketing-ai-personalized-email-campaigns-mailchimp-evaluating-source-mailchimp-com-2${idSuffix}`} href="https://mailchimp.com/pricing/marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Mailchimp</a>,
        as of Oct 25, 2026). If you outgrow these limits, you’ll need to move to a paid plan, but the transition is
        smooth: your data, templates, and automations carry over, and you unlock more advanced features as you
        scale.</p>
      <p className="text-base text-white shadow-text pt-3">
        Mailchimp’s paid plans are structured so you only pay for what you use, scaling with your contact list and
        feature needs. Essentials adds A/B testing, more templates, and SMS marketing. Standard includes automation,
        predictive segmentation, and advanced analytics. Premium is aimed at larger teams and lists, with advanced
        segmentation and priority support. Each plan is designed to offer more as your business grows, so you’re not
        forced to pay for features you don’t need at the start. All paid plans come with a 14-day free trial, and no
        credit card is required to get started.</p>
      <p className="text-base text-white shadow-text pt-3">
        To judge fit, look at your marketing goals and the complexity of your campaigns. If you need to send
        targeted campaigns based on customer behavior, run automated welcome series, or segment your audience for
        different offers, Mailchimp’s core and mid-tier plans are likely enough. The platform’s AI tools help you
        optimize send times, write better subject lines, and identify segments most likely to buy or churn, features
        that are practical for small teams without a dedicated data analyst. If your campaigns are mostly one-off
        blasts to a general list, you may not need the more advanced automation or segmentation, and a lower tier
        could be enough.</p>
      <p className="text-base text-white shadow-text pt-3">
        Integration is another key factor in fit. Mailchimp connects natively with Shopify, WooCommerce, QuickBooks,
        Salesforce, and over 300 other platforms (<a id={`tools-marketing-ai-personalized-email-campaigns-mailchimp-evaluating-source-mailchimp-com-3${idSuffix}`} href="https://mailchimp.com/pricing/marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Mailchimp</a>,
        as of Oct 25, 2026). This means you can automate campaigns based on real customer actions, like purchases,
        abandoned carts, or product views, without manual data transfers. If you run your business on one of these
        platforms, Mailchimp’s integration will save you hours each month and reduce errors from manual imports. If
        you use a less common system, check Mailchimp’s integration directory or consider whether tools like Zapier
        can bridge the gap.</p>
      <p className="text-base text-white shadow-text pt-3">
        Pricing transparency is a strength for Mailchimp. The platform spells out what’s included at each tier, what
        the limits are, and when you’ll need to upgrade. There are no hidden fees for core features, and you can see
        at a glance how many contacts or sends your plan allows. For a small business, this means you can budget
        confidently and avoid the surprise price jumps that come with some competitors. You only pay more when your
        business grows and your needs increase.</p>
      <p className="text-base text-white shadow-text pt-3">
        Mailchimp’s support model also scales with your plan. Free users get email support for the first 30 days (<a id={`tools-marketing-ai-personalized-email-campaigns-mailchimp-evaluating-source-mailchimp-com-4${idSuffix}`} href="https://mailchimp.com/case-studies/petrescue-nonprofit-marketing-automation-flows/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Mailchimp</a>,
        as of Oct 25, 2026). Paid users get 24/7 email and chat support, with phone and priority support on the
        highest tier. This matters if you need help troubleshooting, especially as you start using more advanced
        features or run into <GlossaryLink slug="email-deliverability" className="text-[#0B162A] hover:underline">deliverability</GlossaryLink> issues.</p>
      <p className="text-base text-white shadow-text pt-3">
        When judging fit, consider what you need today and where you expect to be in a year. If you plan to grow
        your list quickly or want to run complex automations, make sure the plan you choose won’t become a
        bottleneck. Mailchimp’s upgrade path is designed to be seamless, but you’ll want to avoid building complex
        workflows on the free plan only to find you need to rebuild them after upgrading. For most small businesses,
        starting on the free or Essentials tier and scaling up as needed is the most cost-effective path.</p>
      <p className="text-base text-white shadow-text pt-3">
        Mailchimp is not the right fit if you need unlimited contacts, advanced <GlossaryLink slug="transactional-email" className="text-[#0B162A] hover:underline">transactional
        email</GlossaryLink>, or a highly customized setup that goes far beyond what its integrations or automation
        builder can handle. In those cases, a more developer-oriented platform may be better. But for the majority
        of small businesses in South Florida looking to automate personalized email campaigns, Mailchimp offers a
        low-risk, affordable entry point with a clear upgrade path as your needs grow.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-mailchimp-on-fit-and-pricing-for-your-business" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to judge Mailchimp on fit and pricing for your business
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
              <h2 id="how-to-judge-mailchimp-on-fit-and-pricing-for-your-business-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to judge Mailchimp on fit and pricing for your business
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
