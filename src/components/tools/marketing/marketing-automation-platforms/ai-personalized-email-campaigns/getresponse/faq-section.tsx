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
              Do I need to know HTML?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              No, you do not need to know HTML to create emails in GetResponse. The platform has a drag-and-drop editor,
              so you can design professional emails without coding. If you want more advanced customization, you can edit
              the HTML source code, but it is not required.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do you offer customizable templates?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes, GetResponse provides a wide range of customizable email templates. You can adjust layouts, colors,
              fonts, and content to fit your brand. Templates are available for different industries and campaign types,
              making it easy to create professional emails quickly.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Are messages created in GetResponse mobile optimized?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes, all emails made in GetResponse are mobile-optimized by default. The responsive design ensures your
              messages look good on any device. You can preview and adjust layouts to give your contacts the best
              experience on both desktop and mobile.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do I have to write messages myself, or do you offer an AI writing assistant?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You do not have to write every email yourself. GetResponse includes an AI-powered email writer that can
              generate subject lines and email content based on your goals. You can refine the copy, adjust the tone, and
              personalize messages to match your brand’s voice.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is an AI campaign generator?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              An AI campaign generator is a tool that uses artificial intelligence and natural language processing to
              automatically create a landing page, an autoresponder email, and a newsletter for your campaign.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How does an AI campaign generator work?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              The AI campaign generator reviews the context and purpose of your campaign, identifies key points, and then
              generates clear, natural-sounding content for your emails and landing pages.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What are the benefits of using an AI campaign generator?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Using an AI campaign generator can save you time, boost efficiency, and help keep the quality and
              consistency of your campaign materials high.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can an AI email generator replace human email writers?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              An AI email generator can create quality email content, but it does not fully replace human writers. People
              are still needed to review and edit the content for accuracy and the right tone.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How long are your contracts?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              GetResponse offers monthly and 12-month billing options. There is also a 14-day free trial where you can
              access premium features. After 14 days, you lose access to premium features unless you upgrade to a paid
              plan.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What features can I try during the 14-day trial?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              During your first 14 days on the Free account, you get access to the premium features of GetResponse. Some
              limits apply to webinars, messages, landing pages, marketing automation, and chats.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What can GetResponse’s AI do for email campaigns?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              GetResponse’s AI Email Generator can help small businesses in Miami-Dade, Broward, and Palm Beach counties
              create email copy, subject lines, layouts, and designs. It uses your campaign objective, tone, and branding
              as input. The platform also offers send-time optimization and, for Enterprise plans, AI product
              recommendations. These are separate features, not a single all-in-one personalization tool.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does it automatically create a different email for every subscriber?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              No, not just by using the AI Email Generator. GetResponse supports personalization through contact fields,
              dynamic content, and behavior-based targeting. These let you adapt emails for each recipient, but the
              standard AI tool does not write a unique email for every contact on its own.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How far beyond “Hi, first name” can personalization go?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You can personalize subject lines and email text with contact-field data, set fallback text if data is
              missing, and show dynamic content based on tags or field values. More advanced campaigns can use actions,
              purchase data, and segmentation to decide who gets which offer. The options you have depend on your plan and
              chosen features.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What customer information do I need?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              The details you need depend on the type of personalization. For contact-field personalization, you need
              stored details like names or custom fields. Audience targeting uses tags, scores, actions, consent fields,
              and ecommerce data. Behavior-triggered campaigns require activity data to reach GetResponse through tracking
              or integrations.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can it automate personalized welcome emails and follow-ups?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. GetResponse supports automated welcome series, drip campaigns, birthday emails, follow-ups based on
              clicks or opens, and event or purchase-based automation. The Starter plan includes one custom workflow,
              while Marketer offers unlimited workflows and advanced segmentation. Check your plan for specific triggers
              and filters.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can AI choose when each subscriber receives an email?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. GetResponse offers send-time optimization with its Perfect Timing feature, and its homepage describes
              AI that recommends the best send time. This function decides when to deliver emails, not what to write.
              Check if this feature is available with your plan and campaign type before relying on it.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can it recommend different products to different customers?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. GetResponse provides AI product recommendations for emails and website shopping. This feature is listed
              under the Enterprise plan, which uses custom pricing. It is not included in standard email-marketing
              subscriptions.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I test it before paying?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. GetResponse advertises a 14-day trial that does not require a credit card. The trial includes premium
              features with some limits. If you do not upgrade, you keep a restricted free version. Make sure to test the
              specific AI and automation features you need, as not all may be fully available during the trial.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Will it connect with an existing CRM, online store, or lead-capture workflow?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              GetResponse offers more than 150 integrations. These include Shopify, WooCommerce, WordPress, Salesforce,
              Microsoft Dynamics 365, and Zapier, along with API access. However, not every integration will sync all
              fields or events you might need for personalized campaigns. Each mapping should be checked to make sure it
              fits your workflow.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I use ChatGPT or Claude with GetResponse?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. GetResponse MCP lets you connect AI assistants like <GlossaryLink slug="chatgpt">ChatGPT</GlossaryLink> or <GlossaryLink slug="claude-ai">Claude</GlossaryLink> to certain account data and
              tools. You can use them to find contacts, review newsletter results, and create drafts for things like
              landing pages, invitation emails, and welcome messages from a single prompt.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
