import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faCogs, faCoins, faPlug, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Social-Driven Businesses" },
    { icon: faCogs, color: "text-white", label: "Visual No-Code Builder" },
    { icon: faCoins, color: "text-[#C83803]", label: "Accessible $14/mo Start" },
    { icon: faPlug, color: "text-white", label: "Sheets & CRM Ready" },
    { icon: faTriangleExclamation, color: "text-[#C83803]", label: "Not A Web Helpdesk" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Manychat is not a generic chatbot platform. It is purpose-built for small businesses, creators, and
        marketers who need to capture and convert leads across Instagram, WhatsApp, Facebook Messenger, SMS,
        TikTok, Telegram, and email. If your business is based in Miami-Dade, Broward, or West Palm Beach and
        your leads come in through social channels, Manychat is likely to be a strong fit. But it is not for
        everyone. The right fit comes down to your channels, your team, and your growth goals.</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with your channels. Manychat shines when your audience is active on Instagram, WhatsApp, or
        Messenger. If most of your inbound leads come through these platforms, whether as DMs, post comments,
        or replies to stories, Manychat’s automation can save you hours every week. It can capture leads
        directly from a comment, trigger a personalized DM, and push that contact into
        your&nbsp;CRM&nbsp;or spreadsheet for instant follow-up. If
        your business gets most of its inquiries through website chat or support email, Manychat is not the
        best fit. Its website chat capabilities are limited compared to tools built for web support, and it
        does not replace a full-service helpdesk or ticketing system.</p>
      <p className="text-base text-white shadow-text pt-3">
        Consider your team’s size and skills. Manychat is designed for business owners and marketers who want
        to set up automation without coding. Its visual automation builder lets you drag and drop rules, tags,
        and actions without writing scripts or hiring a developer. If your team is small and needs a tool that
        &quot;just works&quot; with minimal training, Manychat delivers. The Pro plan covers two users and two
        channels for $14 per month, while the Essential plan allows three channels and three users for $29 per
        month. These plans are accessible for small businesses that want to start fast and scale as they grow.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your team is already using tools like ActiveCampaign or Google Sheets to manage leads, Manychat’s
        integrations make it easy to sync contact data, automate follow-ups, and keep your pipeline organized.
        For businesses that need more advanced&nbsp;CRM&nbsp;features,
        like deal tracking, pipeline automation, or deep analytics, Manychat will not replace a
        full&nbsp;CRM, but it will feed high-quality, segmented leads
        into the systems you already use. It is best seen as the front end of your lead capture pipeline, not
        the entire sales stack.</p>
      <p className="text-base text-white shadow-text pt-3">
        Manychat is also a strong fit for businesses that want to automate repetitive marketing tasks. If you
        spend too much time replying to the same questions, sending links, or chasing down prospects who
        commented on your posts, Manychat’s automation rules can handle these tasks 24/7. It can tag and
        segment leads based on their actions, so you can follow up with targeted offers instead of generic
        blasts. This is especially valuable for businesses with high engagement but limited staff, where every
        missed message is a missed sale.</p>
      <p className="text-base text-white shadow-text pt-3">
        There are cases where Manychat is not the right answer. If you need a chatbot to handle complex
        {" "}<GlossaryLink slug="support-ticket">support tickets</GlossaryLink>, integrate deeply with ERP systems, or manage multi-step sales workflows inside a
        single platform, you will run up against its limits. Manychat is not a replacement for a purpose-built
        support desk or a full-featured&nbsp;CRM. It is not designed
        for businesses that operate mostly through phone, email, or in-person channels with little social
        presence.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in South Florida who want to turn social engagement into organized pipeline,
        Manychat is a proven, affordable, and easy-to-use option. It does not require a big IT budget or a
        dedicated marketing team. If you are unsure whether your use case fits, the best next step is to look
        at where your leads come from today and how many of them start on Instagram, WhatsApp, or Messenger.
        If that is your main flow, Manychat is likely to save you time, reduce errors, and help you close more
        deals with less effort. If not, another tool may be a better fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-chatbot-manychat-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How many inquiries, customer service requests and routine questions do you get a week?</li>
        <li>Would you want to be able to answer routine questions? How do you route callers, inquiries and customer service requests today?</li>
        <li>Do you use any software tools to track routine questions, inquiries or customer service requests?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-manychat-xlink-blog${idSuffix}`} href="/blog/business-operations/cross-platform-chatbot-the-missing-link-in-your-south-florida-lead-capture-pipeline" className="text-[#C83803] hover:underline">AI Chatbot Lead Capture</Link> covers the one thing Manychat is built to prove: a comment on an Instagram or Facebook post triggers a direct message while the prospect is still interested, the lead is tagged, and the contact lands in your CRM or spreadsheet without anyone copying it. It is also clear about the limit that matters for a social-first business, that no vendor claims the bot closes the sale, and that a flow nobody reviews weekly goes stale and starts giving out-of-date answers. Whether Instagram, WhatsApp and Messenger are really where your leads start, and who owns the flows, is what the four-phase assessment in our <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-manychat-xlink-pillar${idSuffix}`} href="/use-cases/business-operations/ai-chatbot" className="text-[#C83803] hover:underline">AI Chatbot</Link> guide settles first.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="is-manychat-right-for-your-business-who-it-fits-and-who-should-look-elsewhere" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Is Manychat Right for Your Business? Who It Fits and Who Should Look Elsewhere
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
              <h2 id="is-manychat-right-for-your-business-who-it-fits-and-who-should-look-elsewhere-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Is Manychat Right for Your Business? Who It Fits and Who Should Look Elsewhere
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
