import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faClock, faRocket, faScaleBalanced, faHandshake } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import Link from "next/link";
export default function RightFitSection() {
  const points = [
    { icon: faUsers, color: "text-[#C83803]", label: "Multi-Channel Small Teams" },
    { icon: faClock, color: "text-white", label: "24/7 Lead Response" },
    { icon: faRocket, color: "text-[#C83803]", label: "Zero IT Overhead" },
    { icon: faScaleBalanced, color: "text-white", label: "Clear Fit Boundaries" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Guided Setup Assessment" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        My AI Front Desk is built for small businesses that want to run a true cross-platform lead capture
        pipeline without adding technical complexity, new staff, or a patchwork of disconnected tools. If you
        are in Miami-Dade, Broward, or West Palm Beach and your team is losing track of conversations, missing
        leads after hours, or spending hours on manual data entry, this platform is made for you. The system
        is designed to centralize every inbound and outbound customer touch, calls, texts, emails, web chats,
        Messenger, Instagram DMs, into a single, unified timeline for each contact. That means you see the
        entire relationship at a glance, respond instantly from any channel, and never have to hunt for
        context or switch between apps to follow up.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your business depends on real-time responses, property management, legal, home services, medical,
        or any field where leads come in around the clock, My AI Front Desk’s 24/7 AI receptionist and
        auto-reply functions close the gap left by human staff. The platform picks up calls and messages when
        your team is busy, on another line, or out of the office, and it does so with real, accurate answers
        pulled from your own business knowledge. It can book appointments live, qualify leads, and escalate to
        a human instantly when needed. For businesses that want to stop losing revenue to voicemail or slow
        replies, this is the fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        My AI Front Desk is also a strong fit for teams that do not want to become IT shops. You do not need
        engineers or developers to get started; the platform is managed and up in about 30 minutes, with no
        code required. Native integrations with HubSpot, Salesforce, and Pipedrive mean
        your&nbsp;CRM&nbsp;updates itself from every call, chat, and
        form, no manual entry, no extra plugins, no risk of missed data. For small teams, this means more time
        spent closing business and less time cleaning up after the tools.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, My AI Front Desk is not the right choice for every business. If your operation is built
        around highly customized, developer-driven workflows, or you require deep, bespoke integrations with
        niche systems that are not supported, a platform built for heavy customization may be a better fit.
        The same goes for businesses that only use a single channel for all communication, if you only ever
        take calls, or only use website chat, a simpler, channel-specific tool may be cheaper and less complex
        to run. My AI Front Desk’s strengths are in unifying and automating across all channels; if your
        process is already simple and single-threaded, the extra power may go unused.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams looking for a basic away message or a simple chatbot that gives the same canned reply to
        every inquiry, My AI Front Desk is overkill. Its AI does more than just acknowledge receipt; it
        answers real questions, books appointments, asks follow-ups, and logs every step to
        your&nbsp;CRM. If you do not need that depth, if you just want
        to tell people you will get back to them, there are lighter, cheaper options.</p>
      <p className="text-base text-white shadow-text pt-3">
        My AI Front Desk also may not be a fit for large enterprises with global, multi-brand operations or
        advanced compliance demands. The platform is designed and priced for small businesses that want to
        move quickly, automate routine work, and keep everything in one place. Its core pricing starts at $249
        per month, which is aimed at small teams replacing manual admin, not at enterprise-scale deployments
        with complex procurement needs.</p>
      <p className="text-base text-white shadow-text pt-3">
        For the small business owner who recognizes their own week in the opening scenario, chasing messages,
        missing leads, and losing sales to silence, My AI Front Desk is the system that actually closes those
        gaps. It is not a generic chatbot, not a bolt-on to your website, and not a voice-only answering
        service. It is a unified AI front desk that captures, qualifies, and logs every lead, on every
        channel, around the clock. For teams ready to stop patching holes and start running a real pipeline,
        this is where to start.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-chatbot-myaifrontdesk-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How many inquiries, <GlossaryLink slug="customer-service">customer service</GlossaryLink> requests and routine questions do you get a week?</li>
        <li>Would you want to be able to answer routine questions? How do you route callers, inquiries and customer service requests today?</li>
        <li>Do you use any software tools to track routine questions, inquiries or customer service requests?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-myaifrontdesk-xlink-blog${idSuffix}`} href="/blog/business-operations/cross-platform-chatbot-the-missing-link-in-your-south-florida-lead-capture-pipeline" className="text-[#C83803] hover:underline">AI Chatbot Lead Capture</Link> reports the figure My AI Front Desk’s own published cases put on the problem this page describes: up to 80 hours a month recovered from manual follow-up and after-hours voicemail once every call, text, web chat and email is logged to one timeline. It also names the setup decision that decides whether that holds in your business: if contacts arrive from spreadsheets and email threads with fields that do not match, the new pipeline fills with duplicates and gaps. Pooling and cleaning that data, and deciding what counts as a lead and which fields are required, is the second phase of the assessment in our <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-myaifrontdesk-xlink-pillar${idSuffix}`} href="/use-cases/business-operations/ai-chatbot" className="text-[#C83803] hover:underline">AI Chatbot</Link> guide.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-should-choose-my-ai-front-desk-and-who-should-not" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Should Choose My AI Front Desk, and Who Should Not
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
              <h2 id="who-should-choose-my-ai-front-desk-and-who-should-not-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Should Choose My AI Front Desk, and Who Should Not
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
