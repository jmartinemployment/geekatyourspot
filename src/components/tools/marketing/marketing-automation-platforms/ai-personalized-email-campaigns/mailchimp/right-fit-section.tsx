import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faBullseye,
  faHandshake,
  faTriangleExclamation,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Ideal Team Profile" },
    { icon: faBullseye, color: "text-white", label: "Clear Growth Goals" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Sales & Marketing Alignment" },
    { icon: faTriangleExclamation, color: "text-white", label: "When To Wait" },
    { icon: faRocket, color: "text-[#C83803]", label: "Confident Next Steps" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Mailchimp is best suited for small businesses and teams in South Florida that want to launch or upgrade
        their personalized email campaigns without needing a dedicated marketing hire or a complex tech stack. If
        your business has a few hundred to a few thousand contacts and you need to save time, reduce manual work,
        and keep costs predictable, Mailchimp’s structure fits. It is designed for non-technical users, so you do
        not need to know coding or <GlossaryLink slug="marketing-automation">marketing automation</GlossaryLink> to
        get started.</p>
      <p className="text-base text-white shadow-text pt-3">
        The strongest fit is for teams that are ready to move beyond sending the same message to everyone but do not
        have the resources or appetite for a heavy, agency-grade platform. With Mailchimp, you can segment your
        audience, automate welcome and follow-up sequences, and use AI to improve subject lines and timing, all with
        guided setup and templates. For a local retailer, service provider, or professional office, this means more
        targeted outreach and higher engagement without adding staff or hours to your week.</p>
      <p className="text-base text-white shadow-text pt-3">
        Mailchimp’s free plan is a practical way to test if automation and personalization will move the needle for
        your business. If you have up to 250 contacts and want to validate your approach before committing to a paid
        plan, you can do so without a credit card or risk of hidden charges (<a id={`tools-marketing-ai-personalized-email-campaigns-mailchimp-right-fit-source-mailchimp-com${idSuffix}`} href="https://mailchimp.com/resources/free-marketing-features-overview/" target="_blank" rel="noopener noreferrer" className="text-[#C83803] hover:underline">Mailchimp</a>,
        as of Oct 25, 2026). This is especially helpful for teams that are not sure what features they will need
        long term. As your business grows, you can add more contacts, users, and advanced features, like SMS
        marketing, predictive segmentation, and priority support, by moving to a paid tier. The upgrade path is
        clear, and you will not be forced to migrate your data or learn a new system.</p>
      <p className="text-base text-white shadow-text pt-3">
        Mailchimp is not the best fit for every business. If you have a very large list, need to send unlimited
        emails from day one, or require deep customization and integrations beyond what is available in Mailchimp’s
        marketplace, you may find the platform limiting. Some businesses with highly regulated data environments or
        enterprise-scale needs may need a tool with more granular user roles, advanced reporting, or custom
        development support. Likewise, if your marketing team is already using a different platform for SMS, CRM, or
        analytics, and integration is not straightforward, another tool may suit you better.</p>
      <p className="text-base text-white shadow-text pt-3">
        Before deciding, assess your real needs. Start by mapping your current data: how many contacts do you have,
        what fields matter, and what systems do they live in? Review your existing marketing workflows, what is
        manual, what is automated, and where do mistakes or delays happen? If your main pain point is sending
        generic emails to everyone, Mailchimp’s segmentation and dynamic content features can solve that. If you are
        struggling to keep up with follow-ups or reminders, Mailchimp’s automation flows and templates remove much
        of the manual work.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are considering Mailchimp, take advantage of the free plan to test your first campaigns. Use the
        built-in tools to segment your list, set up a welcome sequence, and try AI-assisted subject lines. Track
        your results in Mailchimp’s analytics dashboard, open rates, click rates, and conversions. See if engagement
        improves with more personalized content. If you outgrow the free tier, review the paid plan features and
        costs before upgrading. The move is seamless, and you keep your data and campaign history.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams with more complex needs, multiple brands, advanced reporting, or deep integrations, review
        Mailchimp’s marketplace and documentation to see if your requirements are met. If you need to connect to
        Shopify, QuickBooks, Salesforce, or other major platforms, Mailchimp’s integrations are strong and easy to
        set up. For custom workflows, check if Zapier or Make can bridge any gaps.</p>
      <p className="text-base text-white shadow-text pt-3">
        The final step before choosing is to map out your desired future state. What does success look like? How
        will you measure it, by open rates, conversions, or hours saved each week? Mailchimp’s analytics and
        reporting tools let you track these metrics without extra work. If you need help getting started or want to
        shorten the learning curve, Geek @ Your Spot can handle the setup, integration, and training, so your team
        gets value from day one.</p>
      <p className="text-base text-white shadow-text pt-3">
        In the end, Mailchimp is the right choice for South Florida small businesses that want to make email
        marketing personal, timely, and manageable without adding complexity or cost. It is not a one-size-fits-all
        solution, but for most small teams ready to move from generic blasts to targeted, automated campaigns, it
        delivers the right mix of simplicity, power, and scalability. Before you commit, use the free tools and
        resources to test your real-world use cases, then decide if Mailchimp is the platform that will let you grow
        without growing your manual workload.</p>
      <p className="text-base text-white shadow-text pt-3">
        Mailchimp&apos;s own reporting on AI subject lines and send time optimization is one of the sources our post <Link id={`tools-marketing-ai-personalized-email-campaigns-mailchimp-right-fit-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/what-miami-businesses-miss-without-local-ai-automation" className="text-[#C83803] hover:underline">What Miami Businesses Miss Without Local AI Automation</Link> weighs against <Link id={`tools-marketing-ai-personalized-email-campaigns-mailchimp-right-fit-brevo${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-personalized-email-campaigns/brevo" className="text-[#C83803] hover:underline">Brevo</Link>, GetResponse, MailerLite and ActiveCampaign, together with the two conditions, clean contact data and real segments, that have to hold before any of those figures apply to a small list.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a href="#consultationAppointment2xl" id={`tools-marketing-ai-personalized-email-campaigns-mailchimp-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>About how many contacts are on your list?</li>
        <li>What should the emails get people to do: call, book or buy?</li>
        <li>Which email tool do you use now?</li>
      </ul>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-mailchimp-is-right-for-who-should-look-elsewhere-and-what-to-do-before-you-choose" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Mailchimp is right for, who should look elsewhere, and what to do before you choose
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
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
              <h2 id="who-mailchimp-is-right-for-who-should-look-elsewhere-and-what-to-do-before-you-choose-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Mailchimp is right for, who should look elsewhere, and what to do before you choose
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
