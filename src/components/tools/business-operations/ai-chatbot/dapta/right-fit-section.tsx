import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faComments, faCalendarCheck, faCogs, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Local Service Businesses" },
    { icon: faComments, color: "text-white", label: "English & Spanish Ready" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Instant Lead Booking" },
    { icon: faCogs, color: "text-white", label: "Self-Managed Flows" },
    { icon: faTriangleExclamation, color: "text-[#C83803]", label: "Not A Raw Voice API" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Dapta is designed for small and medium-sized businesses that want to capture more leads, qualify them
        instantly, and book appointments automatically, without hiring more staff or building custom software.
        The platform is built for non-technical teams: sales, operations, and marketing leaders who need a
        system that works out of the box and fits into the tools they already use. If you are running a
        plumbing service, dental practice, law firm, logistics company, or any business where calls, texts,
        and chat inquiries come in every day, Dapta is in its element.</p>
      <p className="text-base text-white shadow-text pt-3">
        Dapta’s sweet spot is the local business that cannot afford to miss a single lead, whether it arrives
        by phone, WhatsApp, web chat, or SMS. The agent is bilingual in English and Spanish, making it a
        natural fit for the South Florida market, where switching languages is not an edge case but the daily
        reality. Teams that need to respond instantly, keep a clean record of every conversation, and route
        inquiries based on urgency or value will see the biggest change. Dapta is also for businesses that
        want to own their own flows, building, adjusting, and iterating on their own schedule, not waiting on
        a developer or an outside vendor.</p>
      <p className="text-base text-white shadow-text pt-3">
        But Dapta is not for everyone. If your company is a software vendor that wants to embed a raw
        voice&nbsp;API&nbsp;into your own product, with full
        code-level control over every interaction, Dapta will not give you that. It is not a developer toolkit
        or a platform for building custom logic from scratch. Instead, it is for teams that want to describe
        their business rules in plain language, set up the flows, and let the agent run, no code, no
        engineering. For most small businesses, this is an advantage, because it means you get results in
        hours or days, not weeks or months.</p>
      <p className="text-base text-white shadow-text pt-3">
        There are also businesses that may not need Dapta’s full range. If you only want a simple FAQ bot for
        your website, or your entire customer base communicates in a single channel, a lighter tool might be
        enough. But as soon as you want to connect multiple channels, keep a shared conversation history, and
        automate booking or lead qualification, Dapta’s integrated approach pays off. It is especially
        valuable for teams that want to scale without adding headcount, or need to cover after-hours and
        weekends without missing a beat.</p>
      <p className="text-base text-white shadow-text pt-3">
        The next step for a small business considering Dapta is to look at the real flows in their own
        environment. Where are leads dropping off? Which channels see the most unanswered messages? How many
        times does a customer have to repeat their details before they get a booking? Dapta is at its best
        when it replaces the patchwork of disconnected tools and manual tasks with a single, always-on agent
        that fits the way your team already works. The businesses that get the most from Dapta are the ones
        that want to automate the handoff from inquiry to booking, keep every team member on the same page,
        and do it all without a technical project or a big up-front investment.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in Miami-Dade, Broward, and West Palm Beach, the real decision is not whether to
        automate, but how much control and coverage you need. Dapta’s model is built around fast setup,
        no-code flows, and integrations with the tools you already rely on. If your team needs to answer every
        call, chat, and message, day and night, in English and Spanish, while keeping
        your&nbsp;CRM&nbsp;and calendar in sync, Dapta is built for
        you. If you need a developer playground, look elsewhere. The value is in the time you get back and the
        leads you no longer lose.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-chatbot-dapta-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How many inquiries, customer service requests and routine questions do you get a week?</li>
        <li>Would you want to be able to answer routine questions? How do you route callers, inquiries and customer service requests today?</li>
        <li>Do you use any software tools to track routine questions, inquiries or customer service requests?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-dapta-xlink-blog${idSuffix}`} href="/blog/business-operations/cross-platform-chatbot-the-missing-link-in-your-south-florida-lead-capture-pipeline" className="text-[#C83803] hover:underline">AI Chatbot Lead Capture</Link> sets out what Dapta’s published material supports for a bilingual South Florida business: one agent qualifying callers in English or Spanish on urgency, county and service type, booking onto your calendar while interest is high, and syncing every record to your CRM in real time so nothing is re-keyed. The post also puts Dapta alongside My AI Front Desk, BotPenguin, Manychat and Tidio and shows where a lighter single-channel tool would do, so you can tell whether multi-channel voice and chat is what your leak actually needs. That question, and the data clean-up that comes before it, is the four-phase assessment in our <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-dapta-xlink-pillar${idSuffix}`} href="/use-cases/business-operations/ai-chatbot" className="text-[#C83803] hover:underline">AI Chatbot</Link> guide.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-dapta-is-for-who-it-is-not-and-the-next-step-for-small-businesses" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Dapta Is For, Who It Is Not, and the Next Step for Small Businesses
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
              <h2 id="who-dapta-is-for-who-it-is-not-and-the-next-step-for-small-businesses-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Dapta Is For, Who It Is Not, and the Next Step for Small Businesses
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
