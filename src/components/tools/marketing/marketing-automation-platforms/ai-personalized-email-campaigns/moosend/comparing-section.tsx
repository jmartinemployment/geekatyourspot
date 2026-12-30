import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScaleBalanced,
  faRobot,
  faPlug,
  faCoins,
  faGaugeHigh,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function ComparingSection() {
  const points = [
    { icon: faScaleBalanced, color: "text-white", label: "Side-By-Side Capabilities" },
    { icon: faRobot, color: "text-[#0B162A]", label: "AI Personalization Depth" },
    { icon: faPlug, color: "text-white", label: "Ecosystem Integrations" },
    { icon: faCoins, color: "text-[#0B162A]", label: "Total Cost Of Ownership" },
    { icon: faGaugeHigh, color: "text-white", label: "Ease Of Daily Use" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Moosend stands out among marketing automation platforms by offering advanced segmentation, automation, and
        AI-powered content creation at a price point accessible to small businesses. Unlike many competitors,
        Moosend combines these features in a single, easy-to-use interface, making it practical for teams without
        dedicated technical staff. Its approach to personalized email campaigns is more robust than entry-level
        tools, yet it avoids the complexity and overhead of enterprise platforms.</p>
      <p className="text-base text-white shadow-text pt-3">
        For a small business in South Florida, the main alternatives to Moosend are platforms like <Link id={`tools-marketing-ai-personalized-email-campaigns-moosend-comparing-mailchimp${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-personalized-email-campaigns/mailchimp" className="text-[#0B162A] hover:underline">Mailchimp</Link>, <Link id={`tools-marketing-ai-personalized-email-campaigns-moosend-comparing-activecampaign${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-personalized-email-campaigns/activecampaign" className="text-[#0B162A] hover:underline">ActiveCampaign</Link>, <Link id={`tools-marketing-ai-personalized-email-campaigns-moosend-comparing-getresponse${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-personalized-email-campaigns/getresponse" className="text-[#0B162A] hover:underline">GetResponse</Link>,
        and <Link id={`tools-marketing-ai-personalized-email-campaigns-moosend-comparing-mailerlite${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-personalized-email-campaigns/mailerlite" className="text-[#0B162A] hover:underline">MailerLite</Link>.
        Each of these tools offers some combination of automation, segmentation, and AI, but the depth and
        accessibility of these features vary. Mailchimp is often chosen for its broad integrations and ease of use,
        but its automation features are simpler and its pricing rises quickly as your list grows. ActiveCampaign
        delivers deep automation and CRM features, but comes with a steeper learning curve and higher costs as you
        scale. GetResponse and MailerLite both offer strong automation and affordable entry points, but their AI
        capabilities and segmentation options are not as tightly integrated as those in Moosend.</p>
      <p className="text-base text-white shadow-text pt-3">
        Moosend’s main strength is the way it brings together AI-driven segmentation, behavioral triggers, and a
        built-in AI writer for subject lines and email copy. This means a small team can go beyond basic list blasts
        and actually deliver messages that reflect where each contact is in the customer journey. For example,
        Moosend lets you automatically group contacts by engagement level, purchase intent, or funnel stage, and
        then trigger different follow-ups for each group. This is not just about sending more emails, but about
        sending the right email at the right time, with content that feels relevant. In contrast, many entry-level
        tools only support basic segmentation or require manual setup for every variation.</p>
      <p className="text-base text-white shadow-text pt-3">
        Where Moosend differentiates itself further is in the way it handles repetitive campaign building and
        content creation. Its library of automation recipes and templates, combined with the AI writer, means you
        can reuse high-performing campaigns and draft new ones quickly, without starting from scratch each time. For
        a small team, this saves hours each month and reduces the risk of errors that come from manual copying or
        rushed edits. Competing platforms may offer templates, but few combine them with AI-driven content
        suggestions and robust automation logic in the same workflow.</p>
      <p className="text-base text-white shadow-text pt-3">
        Moosend’s pricing is also a deciding factor for many small businesses. Paid plans start at $9 per month for
        unlimited emails, which is significantly lower than many competitors when sending high volumes or managing a
        growing list (<a id={`tools-marketing-ai-personalized-email-campaigns-moosend-comparing-source-moosend-com${idSuffix}`} href="https://moosend.com/blog/best-time-to-send-an-email/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Moosend</a>,
        as of Oct 25, 2026). For a business that needs to control costs while scaling its marketing, this
        predictability matters. Some platforms charge by the number of emails sent or contacts stored, which can
        make budgeting difficult as your campaigns become more sophisticated. Moosend’s model is straightforward and
        allows you to experiment with automation and segmentation without worrying about sudden price jumps.</p>
      <p className="text-base text-white shadow-text pt-3">
        In real-world use, Moosend’s approach has proven effective for clients who need to grow and engage their
        lists without manual overhead. For instance, the case of Anastasia Blogger, who consistently achieved a 25%
        open rate after moving to Moosend, shows that advanced segmentation and deliverability features can make a
        measurable difference (<a id={`tools-marketing-ai-personalized-email-campaigns-moosend-comparing-source-moosend-com-2${idSuffix}`} href="https://moosend.com/anastasia-case-study/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Moosend</a>,
        as of Oct 25, 2026). Similarly, SimplyDigital collected 15,000 emails in four months using Moosend’s landing
        pages and automation, demonstrating the platform’s ability to power both acquisition and ongoing engagement
        (<a id={`tools-marketing-ai-personalized-email-campaigns-moosend-comparing-source-moosend-com-3${idSuffix}`} href="https://moosend.com/simplydigital-case-study/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Moosend</a>,
        as of Oct 25, 2026). These outcomes are not just about the tool’s features, but about how it enables small
        teams to run campaigns that would otherwise require more staff or outside help.</p>
      <p className="text-base text-white shadow-text pt-3">
        Compared to platforms that focus on a single channel or require add-ons for advanced automation, Moosend is
        built for businesses that want to centralize their email marketing efforts. Its cloud-based architecture and
        focus on ease of use mean that even teams without technical backgrounds can deploy sophisticated campaigns.
        For South Florida businesses that need to move quickly and adapt to changing customer behavior, this
        flexibility is a clear advantage.</p>
      <p className="text-base text-white shadow-text pt-3">
        Moosend is not the only option for personalized email campaigns, but it is one of the few that balances
        affordability, depth, and usability for small businesses. Where a business needs more integrations, a
        broader marketing suite, or advanced CRM features, a platform like ActiveCampaign or Mailchimp may be
        considered. However, for most local teams focused on getting more out of their existing list without adding
        complexity, Moosend’s combination of automation, AI, and cost control is hard to match.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-moosend-compares-to-other-marketing-automation-platforms-for-small-businesses" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Moosend compares to other marketing automation platforms for small businesses
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-moosend-compares-to-other-marketing-automation-platforms-for-small-businesses-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Moosend compares to other marketing automation platforms for small businesses
              </h2>
              {body("-lg")}
            </div>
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
          </div>
        </div>
      </section>
    </>
  );
}
