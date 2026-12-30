import { GlossaryLink } from "@/components/glossary/glossary-link";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faRocket, faCalendarCheck, faHandshake, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Lean Small-Team Fit" },
    { icon: faRocket, color: "text-white", label: "No-IT Rapid Launch" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Booking & Lead Capture" },
    { icon: faHandshake, color: "text-white", label: "Unified Social & Web" },
    { icon: faTriangleExclamation, color: "text-[#C83803]", label: "Not For Custom Code" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        BotPenguin is built for small businesses that need to capture, qualify, and follow up with leads
        across WhatsApp, Instagram, Facebook Messenger, Telegram, SMS, and website chat without adding
        headcount or juggling multiple tools. If your team is tired of missing messages, copying data between
        platforms, or losing leads after hours, BotPenguin is designed to solve those exact problems. Its
        automation flows,&nbsp;unified inbox,
        and&nbsp;CRM&nbsp;integrations mean you spend less time on
        manual tasks and more time actually closing deals. For teams running lean, where every hour and every
        lead counts, this can mean the difference between growth and stagnation.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform is especially well-suited to businesses with no in-house IT or development resources.
        BotPenguin’s no-code setup, ready-made templates, and rapid deployment allow non-technical teams to
        get live quickly. The free plan covers all major channels and includes AI, so even a solo operator or
        a small marketing team can handle multiple inbound streams without hiring a developer or paying for
        add-ons. This makes it a strong fit for local service providers, retail shops, travel agencies, and
        any business where customers reach out on more than one channel and expect a fast, consistent
        response.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your lead capture process relies on qualifying questions, appointment booking, or routing inquiries
        to the right person, BotPenguin’s automation and data mapping features are a direct match. The
        platform lets you build flows that ask the same questions your sales team would, then push the answers
        straight into your&nbsp;CRM&nbsp;or sales pipeline. For teams
        that already use WhatsApp, Instagram, or Facebook to engage customers but struggle to keep up with the
        volume or lose context between channels, BotPenguin’s unified contact profiles and conversation
        history solve the root of the problem. Every message, every answer, and every lead is captured and
        tracked in one place, so nothing falls through the cracks.</p>
      <p className="text-base text-white shadow-text pt-3">
        There are cases where BotPenguin is not the right fit. If your business only needs a simple website
        chat widget, with no plan to use WhatsApp, Instagram, or other messaging apps, a basic live chat tool
        may be cheaper and easier to manage. BotPenguin’s strengths are in multichannel automation and unified
        lead management, so if you only want to cover a single channel and have no need
        for&nbsp;CRM&nbsp;integration or AI-powered flows, its broader
        feature set may be more than you need. Similarly, if your sales process depends on highly customized,
        deeply integrated workflows that go beyond what BotPenguin’s no-code platform supports, you may need a
        developer-driven solution or a platform with more
        advanced&nbsp;API&nbsp;access.</p>
      <p className="text-base text-white shadow-text pt-3">
        BotPenguin is also not a fit for businesses that require enterprise-scale customization, advanced
        analytics, or vertical-specific compliance features beyond what is covered in its standard
        integrations. If your team already has a complex,
        custom-built&nbsp;CRM&nbsp;or marketing automation stack and
        needs a chatbot platform that can plug into dozens of proprietary systems, you may need to look at
        enterprise-focused platforms with specialized support. For most small businesses in Miami-Dade,
        Broward, and West Palm Beach, though, those requirements are rare, and the overhead of a more complex
        tool outweighs the benefits.</p>
      <p className="text-base text-white shadow-text pt-3">
        The best way to decide is to map your lead capture workflow against what BotPenguin automates: Does
        your team need to respond to leads from multiple channels, qualify them with a set of questions, and
        push the data into a&nbsp;CRM&nbsp;or sales pipeline? Do you
        lose leads because messages are missed, delayed, or handled inconsistently? If the answer is yes,
        BotPenguin is designed for you. If not, or if your needs are limited to a single channel with no
        automation or data sync, a simpler tool may suffice. For teams that want to scale up later,
        BotPenguin’s pricing model allows you to start small and add channels, bots, or team members as your
        business grows, without a disruptive migration or a steep learning curve.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-chatbot-botpenguin-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How many inquiries, <GlossaryLink slug="customer-service">customer service</GlossaryLink> requests and routine questions do you get a week?</li>
        <li>Would you want to be able to answer routine questions? How do you route callers, inquiries and customer service requests today?</li>
        <li>Do you use any software tools to track routine questions, inquiries or customer service requests?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-botpenguin-xlink-blog${idSuffix}`} href="/blog/business-operations/cross-platform-chatbot-the-missing-link-in-your-south-florida-lead-capture-pipeline" className="text-[#C83803] hover:underline">AI Chatbot Lead Capture</Link> follows what BotPenguin’s own documentation shows for a social-first business: reply times dropping to seconds once WhatsApp, Telegram, Instagram and website chat land in one inbox, and a single flow that asks a commenter what service they want and pushes the answer into your pipeline. It is just as direct about the two conditions the no-code builder does not remove, someone watching the queue when a hot lead is handed to a human, and someone refining the qualification questions as your business changes. Which channels your customers actually use, and who on your team owns those flows, are settled in the four-phase assessment in our <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-botpenguin-xlink-pillar${idSuffix}`} href="/use-cases/business-operations/ai-chatbot" className="text-[#C83803] hover:underline">AI Chatbot</Link> guide before anything is built.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-should-use-botpenguin-and-when-to-look-elsewhere" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Should Use BotPenguin, and When to Look Elsewhere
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
              <h2 id="who-should-use-botpenguin-and-when-to-look-elsewhere-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Should Use BotPenguin, and When to Look Elsewhere
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
