import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInbox, faBolt, faArrowsRotate, faHeadset, faClock } from "@fortawesome/free-solid-svg-icons";

export default function TransformsSection() {
  const points = [
    { icon: faInbox, color: "text-[#C83803]", label: "Single Shared Workspace" },
    { icon: faBolt, color: "text-white", label: "Instant Automated Replies" },
    { icon: faArrowsRotate, color: "text-[#C83803]", label: "Real-Time CRM Sync" },
    { icon: faHeadset, color: "text-white", label: "Seamless Agent Handoff" },
    { icon: faClock, color: "text-[#C83803]", label: "24/7 Lead Qualification" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        BotPenguin is built to solve the exact problems that slow small businesses down. Instead of treating
        WhatsApp, Instagram, Facebook Messenger, SMS, and website chat as separate jobs, BotPenguin brings
        every message into a single workspace. The team sees every conversation in one place. No more toggling
        between apps. No more missed DMs or forgotten website chats. Every inquiry, from every channel, is
        captured instantly and tracked in a unified pipeline.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first thing this changes is response time. When a prospect messages on any channel, whether it’s a
        Facebook comment, a WhatsApp inquiry, or a direct message on Instagram, BotPenguin triggers a
        real-time, automated conversation. The bot can answer basic questions, qualify the lead, and collect
        key details like name, contact info, and what they are looking for. If the question is complex or the
        lead is hot, the system can alert a human team member to step in, with the full chat history and
        context ready. The customer never has to repeat themselves, and no one waits for hours for a reply.</p>
      <p className="text-base text-white shadow-text pt-3">
        This automation does more than just reply faster. It removes hours of manual work from the team’s
        week. BotPenguin automatically syncs captured lead data, conversation histories, and tags directly
        into external business databases or CRMs. There is no copy-pasting between apps. Every qualified lead
        is logged, with all the details attached, so the sales team can follow up with a complete picture. The
        team spends less time on data entry and more time on real sales conversations. When a returning
        customer reaches out, the system recognizes them and updates their record with new information,
        keeping the pipeline current and accurate.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>WhatsApp, Instagram, Facebook Messenger, SMS, and website chat all managed in one inbox, no more switching tabs or missing messages.</li>
        <li>Automated replies and qualification flows start the second a lead reaches out, so no one waits for a response.</li>
        <li>Lead details and conversation context are pushed straight into the&nbsp;CRM, so the sales team always works from the latest information.</li>
        <li><GlossaryLink slug="live-agent" className="text-[#0B162A] hover:underline">Live agent</GlossaryLink> handoff is built in, when a customer needs a real person, the conversation transfers smoothly, with no lost context.</li>
        <li>After-hours and weekend inquiries are handled automatically; prospects never see a blank screen or get left waiting.</li>
        <li>Customizable workflows mean the chatbot can be tailored to the business’s own sales process, qualifying leads before a person ever gets involved.</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        The impact is clear in real-world outcomes. Galaxy Toyota generated over 800 qualified leads by
        unifying Instagram, Facebook, WhatsApp, and website chats into one pipeline, with every inquiry
        auto-transferred into their&nbsp;CRM&nbsp;within seconds.
        Teams using BotPenguin are not just faster, they are more consistent. Every customer gets the same
        answers, every time, no matter who is on shift. Pricing, product information, and follow-up steps stay
        accurate. There is no confusion or lost sales because of inconsistent replies or missed details.</p>
      <p className="text-base text-white shadow-text pt-3">
        BotPenguin also helps businesses catch leads that would otherwise slip through the cracks. Automated
        flows can trigger when someone comments on a social post or starts a chat, turning engagement into a
        real conversation. The system can ask qualifying questions, capture booking intent, and hand off
        high-value prospects to the right team member, all without manual intervention. This means more leads
        captured, fewer missed opportunities, and a pipeline that is always full.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in South Florida, the difference is not just in the technology. It’s in the hours
        returned to the team, the reduction in missed leads, and the confidence that every <GlossaryLink slug="customer-touchpoint" className="text-[#0B162A] hover:underline">customer touchpoint</GlossaryLink>{" "}
        is covered. Staff can focus on serving customers and closing deals instead of chasing down lost chats
        or updating spreadsheets. The business sees real gains in productivity, revenue, and <GlossaryLink slug="customer-satisfaction" className="text-[#0B162A] hover:underline">customer
        satisfaction</GlossaryLink>, all without adding headcount or extra tools.</p>
      <blockquote cite="https://botpenguin.com/alternatives/tawk-to" className="mt-3 border-l-4 border-white/60 pl-4 italic text-base text-white shadow-text">
        But when your business needs AI as part of the setup, WhatsApp alongside your website widget, and
        automation that runs without a human on the other end, BotPenguin closes those gaps.</blockquote>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-botpenguin-ai-chatbot-returns-hours-and-missed-leads" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How BotPenguin AI Chatbot Returns Hours and Missed Leads
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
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
              <h2 id="how-botpenguin-ai-chatbot-returns-hours-and-missed-leads-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How BotPenguin AI Chatbot Returns Hours and Missed Leads
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
