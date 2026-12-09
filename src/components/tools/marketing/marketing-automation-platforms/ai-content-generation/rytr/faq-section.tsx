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
              What is Rytr?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr is an AI assistant that helps small businesses create written content and manage
              professional relationships. Its Create features help draft emails, posts, ads, and web copy.
              Engage brings together relationship context from your connected communications and helps prepare
              follow-ups.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What can you use Rytr for?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr offers 40 writing use cases, such as emails, blog sections, ads, product descriptions, SEO
              content, and social media posts. It also helps prepare meeting briefs, track commitments, and
              draft messages for follow-ups with contacts.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is Rytr a CRM?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr positions itself as an AI assistant that works like a personal CRM that fills itself in. It
              builds relationship context from your emails, Slack conversations, calls, and meetings, so you
              do not have to enter data by hand. However, this does not mean it replaces a full sales CRM.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is the difference between Rytr Engage and Create?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Engage focuses on relationships: who needs attention, what was discussed, and what you promised.
              Create focuses on writing: drafting and refining emails, posts, ads, and pages. Both use shared
              context about your contacts and writing voice.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is Rytr free?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Rytr has a free plan that gives you 10,000 characters per month, one connected source, 25
              active relationships, 25 Engage actions per month, three person-research runs, and a daily
              briefing. It also includes access to over 40 writing use cases and more than 30 languages.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How much does Rytr cost?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr’s current monthly pricing is: Free at $0 for 10,000 characters, one connected source, and
              25 active relationships. Lite at $9 for all free-plan features plus unlimited characters.
              Personal at $19 for unlimited characters, two connected sources, 250 active relationships, and
              250 Engage actions per month. Pro at $49 for all connected sources, 1,000 active relationships,
              2,000 Engage actions per month, and custom use cases. Yearly billing saves 20 percent compared
              with monthly billing and is charged annually.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Rytr offer unlimited writing?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. The Lite, Personal, and Pro plans include unlimited characters per month. However,
              unlimited writing does not mean unlimited relationship-management activity. Connected sources,
              active relationships, Engage actions, and research runs still have plan-specific limits.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I cancel or change my Rytr subscription?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Rytr allows you to upgrade, downgrade, or cancel your subscription at any time. If you
              cancel, you keep access until the end of your billing period.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Rytr write blog posts?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr supports blog sections, outlines, and other writing formats. Its editor lets you continue,
              expand, shorten, reword, and improve text, so you can develop and refine an article instead of
              just generating a single draft.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Rytr write in my brand voice?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr says it can write in your personal voice or one of 22 preset tones. It also has rewriting
              tools to adjust wording, length, and style before you finalize your content.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What languages does Rytr support?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr’s homepage states that Create supports 38 languages. Its pricing page describes the
              included language access more broadly as “30+ languages.”</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Rytr generate multiple versions of the same content?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Rytr says you can generate up to three variants at once and adjust the creativity level, so
              you can compare alternative wording for the same task.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Rytr have a browser extension?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Its browser extension brings writing tools into text boxes and editors, including options
              to improve, shorten, expand, or continue selected text. It also provides relationship context in
              supported Gmail, Slack, and LinkedIn workflows.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What tools does Rytr connect to?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr lists Gmail, Outlook, Slack, <GlossaryLink slug="google-calendar">Google Calendar</GlossaryLink>, Google Meet, and Granola among the tools it
              works with. Available connections depend on your plan’s connected-source limits.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Rytr help me remember client follow-ups?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Engage is designed to identify contacts needing attention, track promises and commitments,
              prepare meeting context, and draft follow-up messages for review.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Rytr send messages automatically?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr says nothing sends without your approval. Its workflow prepares a draft or suggested action
              for you to review instead of sending communications independently.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How do I receive Rytr’s daily briefings?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr briefings are available in the Rytr app. Rytr also says it can deliver them through
              iMessage or SMS. Email delivery is listed as coming soon. The Pro plan includes both morning and
              evening briefings.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How does Rytr use connected email and conversation data?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Rytr uses connected data to build a unified picture of each relationship. It prepares answers,
              meeting context, and drafts based on this information. You choose which sources to connect and
              can disconnect them at any time.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I correct what Rytr remembers?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Rytr says its memories are visible and can be corrected or removed. It also gives you
              access to the messages, meetings, and notes behind relationship context and drafts.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I delete my data from Rytr?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Rytr says you can disconnect sources and request deletion of imported data and information
              derived from it. Its homepage states that access ends immediately after disconnection, deletion
              is confirmed when completed, and encrypted backups expire within 14 days. These are the vendor’s
              stated controls, not an independent security assessment.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
