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
        Judging whether GetResponse is right for your business comes down to three things: does it fit your team’s
        real workflow, will it scale as you grow, and is the pricing model sustainable for your budget? GetResponse
        is built for small businesses that want to automate personalized email campaigns without hiring extra staff
        or learning complex software. For owners and teams in Miami-Dade, Broward, and Palm Beach, the value is in
        how well it removes manual steps and keeps leads moving through the funnel.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first fit question is whether your business needs more than basic bulk email. If you are only sending
        occasional newsletters to a single list, simpler tools may do the job. But if you want to capture leads from
        forms, segment contacts by behavior or source, and send automated follow-ups that change based on what a
        contact does, GetResponse is designed for that use-case. The platform’s visual automation builder, real-time
        segmentation, and dynamic content blocks make it possible to run advanced nurture and sales campaigns
        without coding or outside help.</p>
      <p className="text-base text-white shadow-text pt-3">
        Scalability is the next test. GetResponse’s Free plan supports up to 500 contacts, 2,500 newsletters per
        month, and one landing page, enough for a small business getting started (<a id={`tools-marketing-ai-personalized-email-campaigns-getresponse-evaluating-source-getresponse-com${idSuffix}`} href="https://www.getresponse.com/referral-program/refer-a-friend.html" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">GetResponse</a>,
        as of Oct 25, 2026). Paid plans remove these limits, add unlimited landing pages and automation workflows,
        and unlock advanced segmentation and reporting. If your business expects to grow its list or run multiple
        campaigns at once, you need to pick a plan that will not hit a ceiling too soon. Geek @ Your Spot helps you
        model what your list and workflow needs will look like in six months or a year, so you do not have to
        migrate systems after outgrowing the free tier.</p>
      <p className="text-base text-white shadow-text pt-3">
        Pricing is straightforward. GetResponse offers a Free account that stays free forever with no credit card
        required, which lets you test the platform and run basic campaigns before committing. The Starter plan is
        priced at $15.58 per month, and the Basic plan starts at $19 per month, both billed monthly. Paid plans add
        features like unlimited newsletters, more automation workflows, custom domains, and advanced segmentation.
        For larger or more complex needs, the Enterprise plan offers flexible billing (monthly, 12, or 24 months)
        and a 30-day pilot program to test the full suite of tools before committing (<a id={`tools-marketing-ai-personalized-email-campaigns-getresponse-evaluating-source-getresponse-com-2${idSuffix}`} href="https://www.getresponse.com/features/email-marketing" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">GetResponse</a>,
        as of Oct 25, 2026). All pricing is published on GetResponse’s own site, so there are no hidden fees or
        surprise charges.</p>
      <p className="text-base text-white shadow-text pt-3">
        What you get for the price matters more than the dollar amount. GetResponse includes unlimited emails,
        landing pages, and automation on paid tiers, so you are not charged extra for sending more campaigns or
        growing your list beyond the free plan’s limits. The main constraint is the number of contacts, when your
        list grows past 500, you need to upgrade (<a id={`tools-marketing-ai-personalized-email-campaigns-getresponse-evaluating-source-getresponse-com-3${idSuffix}`} href="https://www.getresponse.com/features/list-building/form-builder" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">GetResponse</a>,
        as of Oct 25, 2026). If your business depends on frequent campaigns, multiple lead sources, or complex
        segmentation, GetResponse’s all-in-one model is more cost-effective than piecing together separate tools for
        each function.</p>
      <p className="text-base text-white shadow-text pt-3">
        Support is part of the value equation. GetResponse offers 24/7 support on paid plans, with fast response
        times and a user-friendly interface. For small teams that cannot afford to lose time troubleshooting, this
        makes a difference. Geek @ Your Spot provides local implementation and ongoing support, so you always have
        someone to call who understands your setup and your goals.</p>
      <p className="text-base text-white shadow-text pt-3">
        When evaluating fit, consider how GetResponse handles real business scenarios. If your team needs to
        automate follow-up after a form submission, segment contacts by source or interest, and deliver different
        messages based on behavior, GetResponse is built for that. The platform’s automation and segmentation
        features are not add-ons, they are core to how it works. If you need to connect with Facebook Lead Ads or
        run seasonal campaigns, these integrations are supported out of the box.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform’s limits are clear. The Free plan caps contacts at 500 and landing page visits at 1,000 per
        month (<a id={`tools-marketing-ai-personalized-email-campaigns-getresponse-evaluating-source-getresponse-com-4${idSuffix}`} href="https://www.getresponse.com/pricing/free" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">GetResponse</a>,
        as of Oct 25, 2026). If you need more, you upgrade. There is no open scripting or custom <GlossaryLink slug="api" className="text-[#0B162A] hover:underline">API</GlossaryLink> for
        deep modifications; you work within the platform’s configuration and supported integrations. For most small
        businesses, this is a strength, it keeps the system stable and the learning curve manageable. If you need
        highly custom logic, another tool may be a better fit, but for automating personalized email campaigns at
        scale, GetResponse is a strong match.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, weigh total cost of ownership. With GetResponse, you pay for the plan that matches your contact
        list and workflow needs, and you get all the core features, <GlossaryLink slug="email-automation" className="text-[#0B162A] hover:underline">email
        automation</GlossaryLink>, segmentation, landing pages, and reporting, in one place. There are no per-user
        fees or charges for basic support. Geek @ Your Spot helps you choose the right tier, configure your account,
        and migrate your data, so you avoid costly mistakes or downtime during rollout.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, judge GetResponse by how well it fits your business’s real workflow, how it handles growth, and
        whether the pricing model is predictable for your budget. For small businesses in South Florida looking to
        automate personalized email campaigns, GetResponse offers the right mix of power, simplicity, and
        affordability, especially when paired with local implementation and support from Geek @ Your Spot.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-getresponse-on-fit-and-pricing-for-small-business-ai-personalized-email-campaigns" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to judge GetResponse on fit and pricing for small business personalized email campaigns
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
              <h2 id="how-to-judge-getresponse-on-fit-and-pricing-for-small-business-ai-personalized-email-campaigns-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to judge GetResponse on fit and pricing for small business personalized email campaigns
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
