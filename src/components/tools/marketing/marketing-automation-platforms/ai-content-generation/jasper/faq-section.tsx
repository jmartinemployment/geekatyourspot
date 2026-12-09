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
              What is Jasper AI?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper is an AI marketing platform that helps small businesses create on-brand content and
              manage marketing workflows. It brings together writing and image tools, marketing agents, brand
              knowledge, and content pipelines so teams can run campaigns across different channels.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How does Jasper AI work?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper works by combining several AI models with details you provide about your business. Its
              Jasper IQ feature holds your brand voice, audience profiles, product information, and style
              rules. Marketing agents and workflows then use this context to complete specific marketing
              tasks.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How is Jasper different from ChatGPT, Claude, or Gemini?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper stands out because it offers a full marketing workspace: shared brand context,
              specialized marketing agents, content pipelines, and team controls. General-purpose assistants
              like ChatGPT, <GlossaryLink slug="claude-ai">Claude</GlossaryLink>, or <GlossaryLink slug="gemini">Gemini</GlossaryLink> handle a wider range of tasks, but Jasper is focused on
              marketing workflow and brand management, not just writing text.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is Jasper just a chatbot?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              No. Jasper includes a chat interface, but the platform also offers content editors, marketing
              agents, brand management tools, image creation, and workflow automation. Chat is only one way to
              use Jasper, not the whole product.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How much does Jasper AI cost?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              As of October 20, 2026, Jasper lists two plans. The Pro plan is $69 per month or $59 per month if billed annually. It
              includes one seat, core marketing agents, two Brand Voices, five knowledge assets, and three
              audiences. The Business plan has custom pricing and adds advanced workflows, custom agents,
              Jasper Grid, API access, expanded brand context, and governance. The $59 rate is only for annual
              billing.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is Jasper AI free?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper offers a seven-day free trial of its Pro plan. After that, you need to choose a paid Pro
              or Business subscription. There is no ongoing free plan.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Jasper charge for usage as well as seats?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              For some Business features, yes. Jasper uses credits for certain usage-based features like the
              GEO Hub and some agents, in addition to seat pricing. Standard content creation in Chat and
              Canvas does not use credits. Buyers should review the credit rate card and included allocation
              when considering a Business quote.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I cancel Jasper at any time?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper allows you to cancel your subscription at any time, and you will keep access until your
              billing cycle ends. Annual Pro and Business plans both require a 12-month commitment. Canceling
              does not mean you get an automatic refund for unused time.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Jasper write complete blog posts and articles?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper provides a Blog Post agent and long-form content tools that can generate full drafts.
              These drafts still need editing, fact-checking, and refinement before you publish them.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Jasper match my company’s brand voice?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper can generate drafts using your brand voice, but those drafts will still need editing,
              fact-checking, and refinement before they are ready for use.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Jasper repurpose existing content?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper’s Remix Content feature can turn your existing material into assets for other marketing
              channels. Its rewriting tools let you change tone, adjust length, or adapt content for a
              different channel.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Jasper help with SEO and AI search visibility?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper offers SEO content agents and GEO workflows to help improve your visibility in
              AI-generated search answers. Advanced GEO agents are listed as part of the Business plan. These
              tools support your content work but do not guarantee rankings or citations in AI search results.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Jasper create images?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper can generate and edit images as well as text. Its image features include background
              replacement, removal, upscaling, product-image compositing, and more. Check your selected plan
              or Business agreement to confirm which image features are available to you.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Jasper support multiple languages?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper can create or repurpose content in over 30 languages. The Business plan also lists agents
              for translation workflows.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Jasper include a plagiarism checker?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper lists a plagiarism-checking add-on powered by Copyscape. This is described as an add-on,
              so it is not included by default and may require extra steps or costs.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Jasper automate marketing workflows and connect to other tools?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Jasper offers prebuilt agents, lets you create custom agents without code, and includes
              Jasper Grid for systematic content production. The pricing page lists API-powered integrations
              with tools like Zapier, Make, Google Sheets, and BigQuery, plus direct integrations with
              platforms such as Webflow, Google Docs, and Slack. API access and advanced automation are
              available under the Business plan.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can agencies or consultants use Jasper for multiple clients?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Jasper allows agencies and consultants to create separate projects for each client or
              access a client’s Jasper account with permission. Plan limits apply: the Pro plan includes two
              Brand Voices and five knowledge assets, while the Business plan provides unlimited brand voices,
              knowledge assets, and audiences.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Jasper use my business data to train AI models?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper states it does not use customer data to train AI models and does not let third parties
              train their models using Jasper customer data. Data is encrypted in transit and at rest, and
              Jasper uses trusted service providers to run the platform. This does not mean no third party
              ever processes your data.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do I own the content I create with Jasper?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Jasper says customers keep full ownership of their content. This is the platform’s policy, but
              it does not guarantee that every output qualifies for copyright protection or is free from
              third-party rights issues.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
