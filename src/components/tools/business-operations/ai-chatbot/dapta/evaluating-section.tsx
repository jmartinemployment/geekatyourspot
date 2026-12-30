
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faComments, faCogs, faPlug, faScaleBalanced } from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faUserCheck, color: "text-white", label: "Non-Technical Team Fit" },
    { icon: faComments, color: "text-[#0B162A]", label: "Native Bilingual Support" },
    { icon: faCogs, color: "text-white", label: "No-Code Flexibility" },
    { icon: faPlug, color: "text-[#0B162A]", label: "Keep Existing Tools" },
    { icon: faScaleBalanced, color: "text-white", label: "Scalable Team Pricing" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Dapta is built for small and medium-sized businesses that want to capture, qualify, and book leads
        across every inbound channel, without hiring developers or managing a complex software stack. Judging
        whether Dapta fits your team is about more than checking a feature list. The right questions are: does
        it match your sales and intake process, can your team own it without technical help, and does the
        pricing model make sense for your scale?</p>
      <p className="text-base text-white shadow-text pt-3">
        Start with fit. Dapta is designed for non-technical sales and operations teams who want to automate
        lead response, qualification, and booking across voice, SMS, WhatsApp, and web chat. If you need a
        system that answers calls, follows up on texts, handles WhatsApp conversations, and keeps every
        interaction in sync with your&nbsp;CRM, Dapta is purpose-built
        for that job. It is especially strong for bilingual teams, support for both English and Spanish is
        native, and the agent can be trained on your own business content, not just generic FAQs.</p>
      <p className="text-base text-white shadow-text pt-3">
        Dapta’s flexibility comes from its no-code setup. You do not need to know how to script or use
        an&nbsp;API. Instead, you describe your process, what counts
        as a qualified lead, which questions to ask, what triggers a handoff, and Dapta builds the agent to
        fit. This matters for small businesses that need to adapt quickly. If your service area changes, if
        you add a new product, or if you want to tweak your qualifying questions, you can do it through
        Dapti’s configuration interface, not by filing a ticket or waiting for an IT vendor.</p>
      <p className="text-base text-white shadow-text pt-3">
        The extension mechanism is configuration and integrations. Dapta connects natively to over 1,000 apps,
        including&nbsp;CRM&nbsp;and calendar platforms like HubSpot,
        Salesforce, and Google Calendar. This means you can keep your existing tools, no need to rip and
        replace. Every lead, booking, and conversation can be logged where your team already works. For South
        Florida businesses that run their pipeline in one of these systems, Dapta plugs in cleanly, and Geek @ Your Spot LLC handles the mapping so nothing gets lost in translation.</p>
      <p className="text-base text-white shadow-text pt-3">
        Price is where many small businesses hesitate. Dapta’s model is designed to lower the barrier to
        entry. There is a free tier, and most teams can be live in under 30 minutes. For WhatsApp Business,
        Dapta is currently free, with premium pricing coming as usage grows. Larger teams or those with higher
        message volumes may see usage-based pricing, but for small teams, the entry point is set up to be
        risk-free. This is not a platform that locks you into a large upfront investment or forces you to buy
        features you do not need.</p>
      <p className="text-base text-white shadow-text pt-3">
        When weighing Dapta, focus on these criteria:</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Does the agent cover every channel your customers actually use, voice, SMS, WhatsApp, web chat, without needing separate tools?</li>
        <li>Can you set up and adjust qualification logic, booking flows, and escalation rules without technical help?</li>
        <li>Will the agent speak your customer’s language and match your brand’s answers, not just generic scripts?</li>
        <li>Are all outcomes, leads, bookings, transcripts, logged directly to your&nbsp;CRM&nbsp;and calendar, so nothing is lost or duplicated?</li>
        <li>Does the pricing model let you start small, prove value, and scale up only as your volume grows?</li>
        <li>Can you get support and configuration help from a local partner who understands your business environment?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Dapta stands out by making all of these possible for small businesses. The platform is not for
        software companies that want to embed a low-level
        voice&nbsp;API&nbsp;or build custom code-heavy flows. It is
        for teams that want to own their automation, keep every lead in view, and respond on every channel,
        without growing their headcount or tech stack.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC’s role is to close the last mile: configuring Dapta to fit your real intake process,
        mapping every field to your&nbsp;CRM, and training your team
        on how to use and adjust the flows. For a Broward law firm or a Miami-Dade home services company, this
        means you are not left with a tool you have to figure out on your own. You get a system that fits your
        business from day one, with clear ownership and no hidden costs.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, Dapta is a strong fit for small teams that want to automate lead capture and booking
        across every channel, with no technical barriers and a pricing model that matches their scale. The
        platform’s no-code setup, deep integrations, and bilingual support make it a fit for South Florida
        businesses that need to move fast and stay responsive. Judging Dapta is about matching these strengths
        to your workflow, and having a partner who can configure and support it for your environment.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-judge-dapta-fit-flexibility-and-what-the-pricing-model-means-for-small-teams" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Dapta: Fit, Flexibility, and What the Pricing Model Means for Small Teams
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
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
              <h2 id="how-to-judge-dapta-fit-flexibility-and-what-the-pricing-model-means-for-small-teams-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Judge Dapta: Fit, Flexibility, and What the Pricing Model Means for Small Teams
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
