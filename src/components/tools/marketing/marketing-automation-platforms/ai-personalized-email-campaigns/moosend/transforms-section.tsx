import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRobot,
  faBolt,
  faUsers,
  faArrowsRotate,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function TransformsSection() {
  const points = [
    { icon: faRobot, color: "text-[#C83803]", label: "AI-Driven Personalization" },
    { icon: faBolt, color: "text-white", label: "Instant Triggered Replies" },
    { icon: faUsers, color: "text-[#C83803]", label: "Dynamic Audience Segments" },
    { icon: faArrowsRotate, color: "text-white", label: "Synced Sales Handoffs" },
    { icon: faRocket, color: "text-[#C83803]", label: "Scalable Team Output" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Moosend turns your existing email list into a follow-up system that runs itself, so your team can stop
        spending hours on repetitive tasks and start seeing real results. Instead of sending the same message to
        everyone, Moosend lets you segment contacts by interest, behavior, or stage in the customer journey. This
        means each group receives content that matches what they care about, whether it&apos;s a first-time offer, a
        re-engagement note, or a targeted promotion.</p>
      <p className="text-base text-white shadow-text pt-3">
        The core of Moosend’s approach is automation. You set rules once, such as &quot;send a welcome email when
        someone signs up,&quot; or &quot;follow up with a cart reminder if a purchase isn’t completed&quot;, and the
        platform handles the rest. This removes the need for staff to track who gets what, when. Multi-step
        sequences can be built with defined delays and conditions, so every contact receives the right message at
        the right time, without anyone on your team having to remember or check a calendar.</p>
      <p className="text-base text-white shadow-text pt-3">
        Moosend’s <GlossaryLink slug="email-segmentation" className="text-[#0B162A] hover:underline">segmentation</GlossaryLink> tools
        allow you to group contacts by almost any criteria: purchase history, engagement level, location, or even <GlossaryLink slug="custom-field" className="text-[#0B162A] hover:underline">custom
        fields</GlossaryLink> you define. This makes it possible to run highly targeted campaigns, like sending a
        special offer to repeat buyers, or a reactivation sequence to lapsed subscribers, without manual sorting or
        list management. For a small business, this means fewer missed opportunities and more relevant
        communication, all with less effort.</p>
      <p className="text-base text-white shadow-text pt-3">
        Personalization goes beyond just using a first name. Moosend lets you tailor the entire body of each email
        based on what you know about the recipient. If a customer browsed a certain category or left items in their
        cart, your campaign can reference those details directly. <GlossaryLink slug="product-recommendations" className="text-[#0B162A] hover:underline">Product
        recommendations</GlossaryLink>, local offers, and <GlossaryLink slug="dynamic-content" className="text-[#0B162A] hover:underline">dynamic
        content</GlossaryLink> blocks all update automatically, so every recipient feels like the message was
        written just for them. This level of relevance leads to higher <GlossaryLink slug="open-rate" className="text-[#0B162A] hover:underline">open
        rates</GlossaryLink>, more clicks, and ultimately, more sales.</p>
      <p className="text-base text-white shadow-text pt-3">
        Staff no longer have to build every campaign from scratch. Moosend provides automation recipes and a
        built-in AI Writer, which helps draft subject lines and email copy in seconds. This reduces the pressure of
        constant content creation and ensures that every campaign maintains your brand’s voice and quality.
        Templates can be reused and adapted, so you get consistency and speed without sacrificing personalization.</p>
      <p className="text-base text-white shadow-text pt-3">
        Moosend’s analytics dashboard tracks every campaign, showing you who opens, clicks, and converts. This data
        feeds back into your segments, so future campaigns become even more targeted. You can see which messages
        work best with which groups and adjust your strategy without guesswork. For a small team, this means you
        spend less time on trial and error and more on what actually drives results.</p>
      <p className="text-base text-white shadow-text pt-3">
        Integration is straightforward: Moosend accepts CSV or Excel files for importing contacts, as long as
        they’re formatted in UTF-8 and free of special characters. This makes it easy to bring in your existing
        list, and the platform’s compliance tools help keep your data clean and your <GlossaryLink slug="email-deliverability" className="text-[#0B162A] hover:underline">deliverability</GlossaryLink> high.
        Staff no longer have to worry about <GlossaryLink slug="list-hygiene" className="text-[#0B162A] hover:underline">list
        hygiene</GlossaryLink> or invalid emails causing delivery issues.</p>
      <p className="text-base text-white shadow-text pt-3">
        Moosend’s automation covers the full customer <GlossaryLink slug="lifecycle-marketing" className="text-[#0B162A] hover:underline">lifecycle</GlossaryLink>.
        Welcome emails, <GlossaryLink slug="abandoned-cart-email" className="text-[#0B162A] hover:underline">abandoned
        cart reminders</GlossaryLink>, post-purchase follow-ups, and re-engagement sequences all run on autopilot.
        You set the <GlossaryLink slug="trigger" className="text-[#0B162A] hover:underline">triggers</GlossaryLink> and
        conditions, such as &quot;when a subscriber hasn’t opened in 90 days, send a reactivation offer&quot;, and
        Moosend executes the plan. This removes the burden of remembering to follow up and ensures no lead falls
        through the cracks.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform’s pricing starts at $9 per month for unlimited emails, which makes it accessible for small
        businesses looking to scale without adding headcount (<a id={`tools-marketing-ai-personalized-email-campaigns-moosend-transforms-source-moosend-com${idSuffix}`} href="https://moosend.com/blog/best-time-to-send-an-email/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Moosend</a>,
        as of Oct 25, 2026). There are no hidden costs for sending more messages, so you can grow your list and your
        campaigns without worrying about extra charges.</p>
      <p className="text-base text-white shadow-text pt-3">
        Case studies show the impact: Anastasia, a real user, consistently achieves a 25% open rate after switching
        to Moosend, solving the problem of declining engagement as her list grew (<a id={`tools-marketing-ai-personalized-email-campaigns-moosend-transforms-source-moosend-com-2${idSuffix}`} href="https://moosend.com/anastasia-case-study/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Moosend</a>,
        as of Oct 25, 2026). SimplyDigital collected 15,000 emails in four months using Moosend’s <GlossaryLink slug="landing-page" className="text-[#0B162A] hover:underline">landing
        pages</GlossaryLink> and segmentation tools, all without aggressive sales tactics or manual effort (<a id={`tools-marketing-ai-personalized-email-campaigns-moosend-transforms-source-moosend-com-3${idSuffix}`} href="https://moosend.com/simplydigital-case-study/" target="_blank" rel="noopener noreferrer" className="text-[#0B162A] hover:underline">Moosend</a>,
        as of Oct 25, 2026). These are concrete examples of hours saved and results delivered.</p>
      <blockquote cite="https://moosend.com/segmentation/" className="mt-3 border-l-4 border-white/60 pl-4 italic text-base text-white shadow-text">
        Segment your customers based on their behavior, craft unique messages, and build campaigns that convert.</blockquote>
      <p className="text-base text-white shadow-text pt-3">
        Moosend’s automation, segmentation, and AI tools add up to a system that removes the manual, error-prone
        parts of email marketing. Your team gets back hours each week, your list stays engaged, and every campaign
        is more relevant and effective. Instead of chasing after the next send, you focus on strategy and growth,
        knowing that the system is handling the details for you.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="what-moosend-actually-does-for-ai-personalized-email-campaigns" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What Moosend actually does for AI Personalized Email Campaigns
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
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
              <h2 id="what-moosend-actually-does-for-ai-personalized-email-campaigns-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What Moosend actually does for AI Personalized Email Campaigns
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
