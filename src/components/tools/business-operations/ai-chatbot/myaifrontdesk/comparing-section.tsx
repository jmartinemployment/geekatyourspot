import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInbox, faArrowsRotate, faGaugeHigh, faPlug, faCoins } from "@fortawesome/free-solid-svg-icons";

export default function ComparingSection() {
  const points = [
    { icon: faInbox, color: "text-white", label: "True Omnichannel Hub" },
    { icon: faArrowsRotate, color: "text-[#0B162A]", label: "Cross-Channel Context" },
    { icon: faGaugeHigh, color: "text-white", label: "Dynamic Lead Scoring" },
    { icon: faPlug, color: "text-[#0B162A]", label: "Native CRM Sync" },
    { icon: faCoins, color: "text-white", label: "Saved Revenue Tracking" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Small businesses in South Florida looking for an AI chatbot to centralize sales
        conversations face a crowded field. The choice is not just about picking a chatbot, it is about
        picking the system that will actually solve the problem of fragmented communication, lost leads, and
        manual data entry. My AI Front Desk stands out because it is built from the ground up to unify every
        inbound call, text, email, chat, and social DM into a single, actionable timeline for each contact.
        That is not the case with most options on the market.</p>
      <p className="text-base text-white shadow-text pt-3">
        Many chatbot solutions focus on a single channel or bolt onto an existing website as a widget. Others
        promise&nbsp;omnichannel&nbsp;but deliver only partial
        coverage, web chat and SMS, or Messenger and Instagram, but not voice, or not email. With these tools,
        every new channel you add means another inbox to check, another place for leads to fall through the
        cracks, and another workflow to manage. Even when they offer some integrations with CRMs, they often
        require manual mapping, custom logic, or ongoing human oversight to keep the data clean and up to
        date. The result is more admin work, not less.</p>
      <p className="text-base text-white shadow-text pt-3">
        My AI Front Desk, by contrast, is designed as a
        true&nbsp;omnichannel&nbsp;hub. The platform brings
        together website chat, SMS, Facebook Messenger, Instagram DMs, phone calls, and email, all in
        one&nbsp;unified inbox. As calls and messages come
        in, the system automatically labels the channel, attaches the visitor’s identity, and keeps the full
        chat or call history visible. Operators can respond, escalate, or close from one interface, and every
        conversation is linked to the&nbsp;CRM&nbsp;contact with
        read/unread status and timestamps. This means your team sees the whole story, no matter how the
        prospect reached out or who handled the last touchpoint.</p>
      <p className="text-base text-white shadow-text pt-3">
        Competing solutions often leave gaps in context and handoff. For example, a chatbot may qualify a lead
        on your website, but when the same prospect texts or calls, the context is lost. My AI Front Desk
        keeps the context connected across all channels, so no matter where the next message comes from, the
        system recognizes the contact and updates the unified timeline. This is a critical difference for
        businesses that want to avoid repeated questions, missed follow-ups, or confusion about who owns the
        next step.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>My AI Front Desk handles inbound and outbound phone calls, SMS, email, website chat, Messenger, Instagram DMs, and even missed calls, all with one AI engine.</li>
        <li>It auto-replies with real, accurate answers from your own knowledge base, not just canned lines, and can book appointments live during the conversation.</li>
        <li>Every conversation, regardless of channel, is transcribed, summarized, and logged to your&nbsp;CRM&nbsp;automatically, including intent, fit, urgency, and outcome.</li>
        <li>Operators can step in at any time, and the AI hands control back when asked, so there is never a dead end for a customer who wants a human.</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Some platforms claim to be “no-code” but still require technical setup or ongoing developer support to
        maintain integrations and automations. My AI Front Desk is managed and live in about 30 minutes, with
        no code. This means small teams can deploy a working solution quickly, without hiring outside IT or
        burning hours on configuration. The platform also integrates natively with major CRMs like HubSpot,
        Salesforce, and Pipedrive, so conversation data flows automatically without rep effort.</p>
      <p className="text-base text-white shadow-text pt-3">
        When it comes to&nbsp;lead scoring&nbsp;and
        prioritization, most chatbots and CRMs rely on static rules, a set of points for each field or action.
        My AI Front Desk uses real conversation signals from calls, chats, and forms to score leads
        dynamically. It evaluates call outcomes, chat intent, form answers, and engagement across all
        channels, showing your team which contacts are most likely to convert before anyone picks up the
        phone. This is not an add-on or a manual process: it is built into the system and updates as new data
        comes in.</p>
      <p className="text-base text-white shadow-text pt-3">
        Reporting and attribution are another point of difference. Many competing tools offer dashboards, but
        they track vanity metrics or require manual data entry to connect the dots between a conversation and
        a sale. My AI Front Desk tracks calls answered, appointments booked, revenue generated, conversion
        rate, and source attribution by channel. It links each conversion to its originating channel and
        conversation path, so you see which bookings and dollars came from phone AI, web chat, SMS, or another
        touchpoint, without extra work. The &quot;Saved Revenue&quot; metric estimates dollars recovered from
        leads that would have been lost, like after-hours calls that would normally go to voicemail but were
        handled by AI and converted.</p>
      <p className="text-base text-white shadow-text pt-3">
        For buyers comparing platforms, the main alternatives are either single-channel chatbots, generic CRMs
        with bolt-on messaging, or voice-only answering services. None of these match My AI Front Desk’s depth
        in unified, cross-channel lead capture, context preservation, and true automation. Some may be cheaper
        upfront or promise more customization, but they put the burden of setup, maintenance, and manual
        follow-up back on your team. My AI Front Desk is built for businesses that want to centralize and
        automate the entire pipeline, not just patch a single channel or add another inbox.</p>
      <p className="text-base text-white shadow-text pt-3">
        For a business owner in Miami-Dade or Broward who is tired of missed leads and fragmented
        conversations, the real test is not just which platform has the most features, but which one actually
        removes the manual work and blind spots from your week. My AI Front Desk is the only platform in this
        segment that covers every channel, ties every touchpoint to the right contact, and keeps your pipeline
        moving with no extra admin or IT overhead. That is the difference that matters when you are ready to
        stop losing sales to silence and slow follow-up.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-my-ai-front-desk-compares-to-other-lead-capture-and-chatbot-approaches" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How My AI Front Desk Compares to Other Lead Capture and Chatbot Approaches
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#BF5934] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-my-ai-front-desk-compares-to-other-lead-capture-and-chatbot-approaches-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How My AI Front Desk Compares to Other Lead Capture and Chatbot Approaches
              </h2>
              {body}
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
