import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faRocket, faScaleBalanced, faGaugeHigh, faHandshake } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import Link from "next/link";
export default function RightFitSection() {
  const points = [
    { icon: faUsers, color: "text-[#C83803]", label: "E-Commerce & Service Teams" },
    { icon: faRocket, color: "text-white", label: "No-Developer Visual Setup" },
    { icon: faScaleBalanced, color: "text-[#C83803]", label: "Know When Not to Use" },
    { icon: faGaugeHigh, color: "text-white", label: "Plan Volume Limits" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Channel Assessment Next Step" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Tidio is designed for e-commerce businesses, small and mid-sized support teams, and local service
        providers who need to capture, qualify, and convert leads across multiple channels. If your team is
        answering questions on your website, Instagram, WhatsApp, and email, and you are losing track of who
        said what, or missing follow-ups because you cannot see the whole customer journey, Tidio is built for
        you. Its shared inbox, Lyro AI agent, and Flows automation builder are all aimed at teams that want to
        automate the repetitive work, keep conversations personal, and never let a warm lead slip through the
        cracks.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in Miami-Dade, Broward, and Palm Beach counties, the fit is even tighter. Tidio’s
        setup is simple enough for a non-technical owner or manager to handle, but deep enough to scale as
        your business grows. You do not need a developer to build automations or connect
        your&nbsp;CRM. The platform’s free plan lets you test real
        conversations before committing to a paid tier, so you can see how it handles your actual lead flow.
        For Shopify stores, the native integration means your sales and support teams can see cart details and
        order history right in the chat, without switching tools.</p>
      <p className="text-base text-white shadow-text pt-3">
        Tidio is not the right fit for every business. If you need a chatbot that runs only on your website
        and never touches social or messaging apps, simpler, single-channel tools may be cheaper and easier to
        manage. If you have a large, distributed team with deep IT resources and want to build highly
        customized, code-driven chat flows, enterprise platforms with developer APIs may offer more
        flexibility. Tidio is also not meant for teams that want to keep support and sales completely
        separate, or for businesses that do not need AI-driven automation at all.</p>
      <p className="text-base text-white shadow-text pt-3">
        There are a few technical limits to keep in mind. The free plan supports up to 10 seats and 50
        billable conversations per month. If you expect higher volumes or have a larger team, you will need to
        move to a paid plan. Some advanced features and integrations are only available on higher tiers, so it
        is worth mapping your requirements against Tidio’s published pricing and feature lists before making a
        decision.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses ready to move beyond fragmented messaging, the next step is straightforward.
        Review your current channels and lead flow. List the platforms where customers reach you, website,
        Messenger, WhatsApp, Instagram, and email, and map where conversations are getting lost or delayed. If
        you see repeated questions, missed follow-ups, or leads that never make it into
        your&nbsp;CRM,
        Tidio’s&nbsp;unified inbox&nbsp;and automation tools
        can close those gaps. The real value comes from connecting every channel, routing qualified leads, and
        letting your team focus on high-value conversations instead of chasing context. For most small teams,
        that is how you recover hours each week and stop losing sales to a broken messaging pipeline.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-chatbot-tidio-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>How many inquiries, <GlossaryLink slug="customer-service">customer service</GlossaryLink> requests and routine questions do you get a week?</li>
        <li>Would you want to be able to answer routine questions? How do you route callers, inquiries and customer service requests today?</li>
        <li>Do you use any software tools to track routine questions, inquiries or customer service requests?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-tidio-xlink-blog${idSuffix}`} href="/blog/business-operations/cross-platform-chatbot-the-missing-link-in-your-south-florida-lead-capture-pipeline" className="text-[#C83803] hover:underline">AI Chatbot Lead Capture</Link> gives the two numbers Tidio publishes for small service and e-commerce sites: more than half of website visitors engage with the bot, and over 3% of all site traffic becomes a lead through the automated chat flow, from the same traffic and without longer hours. It also places Tidio’s drag-and-drop builder and instant human handoff where they belong, as the <GlossaryLink slug="web-chat">web chat</GlossaryLink> piece of a pipeline that may still need My AI Front Desk for calls or BotPenguin for WhatsApp. Which of your channels comes first, and how many conversations a month the pipeline has to carry, is decided in the four-phase assessment in our <Link id={`tools-marketing-marketing-automation-platforms-ai-chatbot-tidio-xlink-pillar${idSuffix}`} href="/use-cases/business-operations/ai-chatbot" className="text-[#C83803] hover:underline">AI Chatbot</Link> guide.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="is-tidio-the-right-fit-who-should-use-it-who-should-not-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Is Tidio the Right Fit? Who Should Use It, Who Should Not, and What to Do Next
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
              <h2 id="is-tidio-the-right-fit-who-should-use-it-who-should-not-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Is Tidio the Right Fit? Who Should Use It, Who Should Not, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
