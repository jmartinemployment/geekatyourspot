import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function FaqSection() {
  return (
    <section className="min-h-screen bg-[#024059] text-white py-5">
      <div className="container">
        <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
          <div className="col-span-12">
            <h2 id="frequently-asked-questions" className="text-white text-[6vw] sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="col-span-12">
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How quickly can we launch a financial services chatbot?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Launch time depends on how complex your workflows are, which channels you want to use, what
              integrations you need, and whether your content is ready. BotPenguin’s no-code setup and
              ready-made templates help financial teams in Miami-Dade, Broward, and West Palm Beach get up and
              running fast, without long development cycles.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can BotPenguin integrate with our existing financial tools?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. BotPenguin supports over 100 integrations. This lets your financial team connect chat
              workflows with your CRM, business tools, and operational systems. You can keep your current
              processes, data flows, and handoffs in place.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can we customize the chatbot for different financial workflows?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. You can set up separate flows for onboarding, lead qualification, document collection,
              service requests, appointment booking, and escalation. Each workflow can have its own routing
              rules, knowledge sources, and next steps, tailored to your financial services.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How are sensitive or complex client requests handled?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              BotPenguin can route sensitive, complex, or advice-related conversations to your human team,
              keeping all the context. For larger deployments, you should review chatbot compliance for
              financial services to meet your regulatory needs.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can one chatbot support multiple financial service teams?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. BotPenguin can serve lenders, NBFCs, accounting firms, advisory operations, and fintech
              teams. Each team can have its own workflows, knowledge sources, routing logic, and client
              journeys, while management stays centralized.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can we use AI agents and voice alongside the chatbot?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. You can combine chatbots with <GlossaryLink slug="ai-agent">AI agents</GlossaryLink> and voice features for multi-step workflows,
              inbound calls, lead qualification, and routing. Regulated decisions, approvals, and financial
              advice can stay with your human team.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What support is available after launch?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You get dedicated support for setup, platform adoption, <GlossaryLink slug="troubleshooting">troubleshooting</GlossaryLink>, and ongoing use.
              BotPenguin’s team can help you refine workflows, adjust automation, and maintain your chatbot as
              your financial services business grows or changes.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How does BotPenguin connect with my existing accounting software or CRM?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              BotPenguin connects directly with major CRM platforms like Zoho CRM and HighLevel. For
              accounting tools such as QuickBooks Online or Xero, it uses native&nbsp;<Link id="tools-marketing-ai-chatbot-botpenguin-faq-zapier" href="/tools/marketing/zapier" className="text-[#C83803] hover:underline">Zapier</Link>&nbsp;integrations. This
              setup lets the chatbot send lead details, payment questions, or scheduling data right into your
              financial pipeline, so you do not have to enter data by hand.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can this bot handle billing inquiries or payment processing?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              BotPenguin does not calculate complex tax metrics on its own, but it works as a smart front-end.
              It can guide customers through payment links, collect billing details, log <GlossaryLink slug="support-ticket">support tickets</GlossaryLink> for
              your accounting team, and update customer profiles through webhook connections to your payment
              gateways.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Which platforms can I actually use this chatbot on?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You can use BotPenguin on your Website, WhatsApp, Instagram, Facebook, and Telegram. All
              conversations from these channels go into one Unified Inbox, so your team does not need to check
              multiple apps to capture leads.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              WhatsApp is huge for our local customer base in South Florida. Is BotPenguin verified?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. BotPenguin is an official Meta Business Partner for WhatsApp AI chatbot and Facebook
              solutions. Your business gets access to the official <GlossaryLink slug="whatsapp-api">WhatsApp Business API</GlossaryLink>, which means high
              message delivery, compliance, and use of official interactive messaging templates without
              risking account bans.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do I need a programmer on staff to set up or maintain these AI workflows?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              No. BotPenguin uses a no-code flow builder. You can build, train, and launch chat or voice
              workflows with a visual drag-and-drop tool. Geek @ Your Spot LLC can set up the initial system, and
              your staff can handle daily updates or view analytics without any coding.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What are the upfront costs to test this out for my business?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              There is a Free Forever Plan that does not require a credit card. This lets you build a
              proof-of-concept, test the chatbot on your website or social channels, and see real lead
              generation results before you decide to upgrade.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What happens if a customer query is too complex for the AI agent?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              BotPenguin has built-in Live Chat and fallback options. If the AI faces a complex accounting
              question, a disputed invoice, or a high-value sales lead, it quickly routes the chat to a human
              team member through the unified inbox or mobile app. This way, no customer gets left waiting.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
