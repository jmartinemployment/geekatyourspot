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
        Judging Brevo for your small business means weighing how its automation, personalization, and pricing model
        line up with your actual needs, without paying for features you will never use or getting boxed in by hidden
        limits. Brevo’s structure makes it clear where it fits best: teams that want to automate personalized email
        campaigns, reach more people with fewer manual steps, and keep costs predictable as they grow.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with the basics: Brevo’s free plan covers up to 9,000 emails per month, capped at 300 per day, and
        supports unlimited automations for up to 2,000 contacts (<a id={`tools-marketing-ai-personalized-email-campaigns-brevo-evaluating-source-brevo-com${idSuffix}`} href="https://www.brevo.com/all-wp-components/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Brevo</a>,
        as of Oct 26, 2026). For a small business in Miami-Dade, Broward or Palm Beach counties, this is usually
        enough to run segmented campaigns, automate standard follow-ups, and test what works without spending
        anything upfront. The daily cap means you need to plan for steady outreach rather than big one-off blasts,
        but it also reduces the risk of being flagged for spam or burning your list with too many emails at once.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you outgrow the free tier, Brevo’s paid plans start at $9 per month and lift daily sending limits,
        letting you scale up as your audience grows (<a id={`tools-marketing-ai-personalized-email-campaigns-brevo-evaluating-source-brevo-com-2${idSuffix}`} href="https://www.brevo.com/blog/b2b-marketing-automation/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Brevo</a>,
        as of Oct 26, 2026). The Standard Plan adds features like A/B testing and send time optimization, which are
        critical if you want to improve open rates and engagement. For teams that want to run more sophisticated
        tests or manage larger lists, this unlocks the tools needed to keep improving results. Brevo’s pricing is
        transparent: you pay for the sending capacity and feature set you use, not for seats or contacts alone.</p>
      <p className="text-base text-white shadow-text pt-3">
        What sets Brevo apart for small teams is that it does not force you into buying a full CRM, SMS credits, or
        advanced features if you do not need them. Unlike some platforms that bundle everything into expensive
        tiers, Brevo’s approach is modular. You can use its core email automation and segmentation without paying
        for add-ons you will not use. This is especially important for businesses with tight budgets or those just
        starting with automation.</p>
      <p className="text-base text-white shadow-text pt-3">
        Deliverability is another area to weigh. Brevo includes tools to protect sender reputation, such as list
        hygiene features, inbox warm-up, and authentication protocols (DKIM, SPF, DMARC). The platform also monitors
        engagement signals and offers deliverability testing, so you can spot problems before they cost you
        business. For small businesses, this reduces the technical overhead and risk of emails landing in spam,
        which is a common failure point with budget tools that lack these protections.</p>
      <p className="text-base text-white shadow-text pt-3">
        Analytics and reporting are built into every plan. Brevo’s dashboard tracks opens, clicks, conversions, and
        lets you see which campaigns drive real results. The AI highlights what is working and what needs attention,
        so you do not have to dig through raw data or pay for a separate analytics tool. This is essential for small
        teams that need to justify marketing spend and make quick decisions about what to change.</p>
      <p className="text-base text-white shadow-text pt-3">
        When judging fit, consider how Brevo handles segmentation and personalization. You can group contacts by
        behavior, purchase history, or engagement without manual list-building. The automation builder lets you set
        up complex workflows visually, so you do not need to code or hire a specialist. For businesses that want to
        move beyond batch-and-blast emails, this is a major advantage, and one that saves hours every week compared
        to tools that make you do everything by hand.</p>
      <p className="text-base text-white shadow-text pt-3">
        Brevo’s extension mechanism is integration-focused, not custom scripting. You can connect it to platforms
        like Shopify, Airtable, or Contentsquare through built-in connectors and webhooks. For most small
        businesses, this means you can plug Brevo into your website, forms, or CRM without a developer. If you need
        more advanced integrations, Geek @ Your Spot can map your data and handle the technical setup, but for most
        teams, the out-of-the-box options are enough.</p>
      <p className="text-base text-white shadow-text pt-3">
        One limitation to note: the free plan’s daily sending cap can be restrictive if you need to send large
        campaigns quickly. For a business running a time-sensitive promotion or with a big list, you may need to
        move up to a paid plan sooner. Also, while Brevo’s automation is powerful, it is configuration-based, if you
        want to write <GlossaryLink slug="custom-script" className="text-[#0B162A] hover:underline">custom scripts</GlossaryLink> or build highly bespoke workflows, you may need a platform with more developer
        tools.</p>
      <p className="text-base text-white shadow-text pt-3">
        To judge Brevo’s value, look at the total cost of ownership. You get a generous free tier, affordable paid
        plans, and no hidden fees for basic segmentation, automation, or reporting. Deliverability tools are
        included rather than sold as extras, and you do not pay per user. For small businesses that want to automate
        email campaigns, personalize outreach, and track ROI without hiring more staff or buying a suite of add-ons,
        Brevo’s model is built for fit and cost control.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, Brevo is best judged on how it automates what matters, triggered, personalized email campaigns,
        without forcing you into a bigger, more complex system than you need. Its pricing is clear, its features
        scale with growth, and its protections for deliverability and analytics reduce risk and manual work. For
        small businesses in South Florida, Brevo’s fit comes from doing more with less: more relevant emails, more
        timely follow-ups, and more sales, with fewer hours spent on setup and troubleshooting.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-brevo-for-fit-and-value-when-buying-for-a-small-business" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to judge Brevo for fit and value when buying for a small business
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
              <h2 id="how-to-judge-brevo-for-fit-and-value-when-buying-for-a-small-business-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to judge Brevo for fit and value when buying for a small business
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
